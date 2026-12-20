"""Camera ingestion: frame fan-out, MJPEG/RTSP/snapshot sources, LAN scanning.

Everything here is stdlib only.  RTSP is delegated to ``ffmpeg`` when it is
installed; MJPEG and snapshot URLs work with no external binaries at all.
"""

from __future__ import annotations

import queue
import re
import socket
import threading
import urllib.error
import urllib.request
from concurrent.futures import ThreadPoolExecutor, as_completed

USER_AGENT = "OSBCam/1.0 (+phone-as-camera hub)"
SOI = b"\xff\xd8"
EOI = b"\xff\xd9"

# Ports commonly used by "old phone as IP camera" apps on Android/iOS.
USUAL_PORTS = (8080, 8081, 8082, 4747, 5000, 8090)

# Paths those apps expose.  IP Webcam: /video (MJPEG) and /shot.jpg.
CANDIDATE_PATHS = ("/video", "/shot.jpg", "/mjpegfeed", "/stream", "/video.mjpg")


# ---------------------------------------------------------------------------
# Frame fan-out
# ---------------------------------------------------------------------------
class FrameBus:
    """Keeps the newest frame of a camera and fans frames out to subscribers.

    Slow consumers never block the producer: their queue holds a couple of
    frames and older ones are dropped.
    """

    def __init__(self):
        self._lock = threading.Lock()
        self._latest: bytes | None = None
        self._seq = 0
        self._subs: set[queue.Queue] = set()
        self._last_push = 0.0

    def publish(self, data: bytes) -> int:
        if not data:
            return self._seq
        with self._lock:
            self._latest = data
            self._seq += 1
            seq = self._seq
            subs = list(self._subs)
        for sub in subs:
            try:
                sub.put_nowait((seq, data))
            except queue.Full:
                try:
                    sub.get_nowait()
                except queue.Empty:
                    pass
                try:
                    sub.put_nowait((seq, data))
                except queue.Full:
                    pass
        return seq

    def subscribe(self, maxsize: int = 3) -> queue.Queue:
        sub: queue.Queue = queue.Queue(maxsize=maxsize)
        with self._lock:
            self._subs.add(sub)
            latest = self._latest
            seq = self._seq
        if latest is not None:
            try:
                sub.put_nowait((seq, latest))
            except queue.Full:
                pass
        return sub

    def unsubscribe(self, sub: queue.Queue) -> None:
        with self._lock:
            self._subs.discard(sub)

    def latest(self) -> tuple[int, bytes | None]:
        with self._lock:
            return self._seq, self._latest

    @property
    def seq(self) -> int:
        with self._lock:
            return self._seq

    def subscriber_count(self) -> int:
        with self._lock:
            return len(self._subs)


# ---------------------------------------------------------------------------
# JPEG helpers
# ---------------------------------------------------------------------------
def looks_like_jpeg(data: bytes) -> bool:
    return bool(data) and data[:2] == SOI


def iter_jpegs(stream, chunk_size: int = 65536, max_frame: int = 12 * 1024 * 1024):
    """Yield complete JPEG blobs from a byte stream (used for ffmpeg pipes)."""
    buf = bytearray()
    while True:
        chunk = stream.read(chunk_size)
        if not chunk:
            return
        buf += chunk
        while True:
            start = buf.find(SOI)
            if start < 0:
                buf.clear()
                break
            end = buf.find(EOI, start + 2)
            if end < 0:
                if start:
                    del buf[:start]
                break
            yield bytes(buf[start : end + 2])
            del buf[: end + 2]
        if len(buf) > max_frame:
            buf.clear()


# ---------------------------------------------------------------------------
# MJPEG pull
# ---------------------------------------------------------------------------
def _read_body(resp, content_length: int | None) -> bytes:
    if content_length is not None:
        remaining = content_length
        chunks = []
        while remaining > 0:
            chunk = resp.read(min(65536, remaining))
            if not chunk:
                break
            chunks.append(chunk)
            remaining -= len(chunk)
        return b"".join(chunks)
    return b""


def iter_multipart(resp):
    """Parse a multipart/x-mixed-replace MJPEG stream into JPEG frames."""
    while True:
        line = resp.readline()
        if not line:
            return
        if not line.startswith(b"--"):
            continue
        # Read the part headers.
        headers: dict[bytes, bytes] | None = {}
        while True:
            header = resp.readline()
            if not header:
                return
            if header in (b"\r\n", b"\n"):
                break
            if not header.strip():
                break
            if header.startswith(b"--"):
                headers = None
                break
            name, _, value = header.partition(b":")
            headers[name.strip().lower()] = value.strip()
        if headers is None:
            continue
        length = headers.get(b"content-length")
        try:
            size = int(length) if length is not None else None
        except ValueError:
            size = None
        if size is not None:
            body = _read_body(resp, size)
        else:
            # No content-length: read until the JPEG end marker.  Slowish but
            # only used by cameras that omit the header.
            body = _read_until_eoi(resp)
        if looks_like_jpeg(body):
            yield body


def _read_until_eoi(resp, limit: int = 16 * 1024 * 1024) -> bytes:
    buf = bytearray()
    while len(buf) < limit:
        chunk = resp.read(4096)
        if not chunk:
            break
        buf += chunk
        end = buf.find(EOI)
        if end >= 0:
            start = buf.find(SOI)
            if start >= 0:
                return bytes(buf[start : end + 2])
            return b""
    return b""


def open_stream(url: str, timeout: float = 10.0):
    request = urllib.request.Request(
        url, headers={"User-Agent": USER_AGENT, "Accept": "*/*"}
    )
    return urllib.request.urlopen(request, timeout=timeout)


class PullSource(threading.Thread):
    """Continuously pull an MJPEG or snapshot URL and hand frames to a callback."""

    def __init__(
        self,
        cam_id: str,
        kind: str,
        url: str,
        on_frame,
        on_status=None,
        fps: float = 10.0,
        stop_event: threading.Event | None = None,
    ):
        super().__init__(name=f"pull-{cam_id}", daemon=True)
        self.cam_id = cam_id
        self.kind = kind  # "mjpeg" | "snapshot" | "rtsp"
        self.url = url
        self.on_frame = on_frame
        self.on_status = on_status or (lambda *a, **k: None)
        self.fps = max(1.0, float(fps or 10))
        self.stop_event = stop_event or threading.Event()
        self.backoff = 1.0

    def stop(self) -> None:
        self.stop_event.set()

    # -- thread body -------------------------------------------------------
    def run(self) -> None:
        if self.kind == "rtsp":
            self._run_rtsp()
            return
        while not self.stop_event.is_set():
            try:
                self._connect_and_stream()
                self.backoff = 1.0
            except Exception as exc:  # noqa: BLE001 - network can fail any way
                self.on_status("error", str(exc)[:300])
                if self.stop_event.wait(self.backoff):
                    return
                self.backoff = min(self.backoff * 2, 20.0)

    def _connect_and_stream(self) -> None:
        with open_stream(self.url, timeout=12) as resp:
            ctype = (resp.headers.get("Content-Type") or "").lower()
            self.on_status("online", ctype or "unknown")
            if self.kind == "snapshot" or ("image/" in ctype and "multipart" not in ctype):
                data = resp.read(8 * 1024 * 1024)
                if looks_like_jpeg(data):
                    self.on_frame(data)
                # Snapshot cameras need polling.
                self._poll_snapshot_gap()
                return
            # Some cameras lie about the content type; parse multipart anyway.
            for frame in iter_multipart(resp):
                if self.stop_event.is_set():
                    return
                self.on_frame(frame)
            self._poll_snapshot_gap()

    def _poll_snapshot_gap(self) -> None:
        """Avoid a hot reconnect loop when the URL only serves single frames."""
        self.stop_event.wait(max(0.2, 1.0 / self.fps))

    def _run_rtsp(self) -> None:
        import shutil
        import subprocess

        ffmpeg = shutil.which("ffmpeg")
        if not ffmpeg:
            self.on_status(
                "error",
                "RTSP needs ffmpeg installed (brew install ffmpeg / apt install ffmpeg)",
            )
            return
        while not self.stop_event.is_set():
            cmd = [
                ffmpeg,
                "-hide_banner",
                "-loglevel", "error",
                "-rtsp_transport", "tcp",
                "-fflags", "nobuffer",
                "-flags", "low_delay",
                "-i", self.url,
                "-an",
                "-f", "mjpeg",
                "-q:v", "5",
                "-r", str(int(self.fps)),
                "pipe:1",
            ]
            proc = subprocess.Popen(
                cmd,
                stdout=subprocess.PIPE,
                stderr=subprocess.PIPE,
                bufsize=1024 * 1024,
            )
            self.on_status("online", "rtsp")
            try:
                for frame in iter_jpegs(proc.stdout):
                    if self.stop_event.is_set():
                        break
                    self.on_frame(frame)
                err = b""
                try:
                    err = proc.stderr.read(4000) if proc.stderr else b""
                except Exception:
                    pass
                self.on_status("error", (err.decode("utf-8", "replace") or "rtsp ended").strip()[:300])
            finally:
                proc.kill()
                try:
                    proc.wait(timeout=3)
                except Exception:
                    pass
            if self.stop_event.wait(3):
                return


# ---------------------------------------------------------------------------
# Network discovery
# ---------------------------------------------------------------------------
def local_ip() -> str:
    """Best-effort primary LAN address (no packets are actually sent)."""
    sock = socket.socket(socket.AF_INET, socket.SOCK_DGRAM)
    try:
        sock.connect(("8.8.8.8", 80))
        return sock.getsockname()[0]
    except OSError:
        return "127.0.0.1"
    finally:
        sock.close()


def local_ips() -> list[str]:
    ips: set[str] = set()
    try:
        for info in socket.getaddrinfo(socket.gethostname(), None, socket.AF_INET):
            ips.add(info[4][0])
    except OSError:
        pass
    try:
        ips.add(local_ip())
    except OSError:
        pass
    ips.discard("127.0.0.1")
    return sorted(ips)


def probe_camera(host: str, port: int, timeout: float = 2.0) -> dict | None:
    """Probe one host:port for a usable MJPEG or snapshot endpoint."""
    for path in CANDIDATE_PATHS:
        url = f"http://{host}:{port}{path}"
        try:
            with open_stream(url, timeout=timeout) as resp:
                ctype = (resp.headers.get("Content-Type") or "").lower()
                server = resp.headers.get("Server") or ""
                if "multipart" in ctype:
                    # Read a little so we know frames actually arrive.
                    peek = resp.read(2048)
                    if SOI in peek:
                        return {
                            "host": host,
                            "port": port,
                            "kind": "mjpeg",
                            "url": url,
                            "content_type": ctype,
                            "server": server,
                        }
                elif "image/" in ctype:
                    data = resp.read(2 * 1024 * 1024)
                    if looks_like_jpeg(data):
                        return {
                            "host": host,
                            "port": port,
                            "kind": "snapshot",
                            "url": url,
                            "content_type": ctype,
                            "server": server,
                        }
        except (urllib.error.URLError, OSError, ValueError, TimeoutError):
            continue
        except Exception:
            continue
    return None


def _port_open(host: str, port: int, timeout: float) -> bool:
    sock = socket.socket(socket.AF_INET, socket.SOCK_STREAM)
    sock.settimeout(timeout)
    try:
        return sock.connect_ex((host, port)) == 0
    except OSError:
        return False
    finally:
        sock.close()


def scan_lan(
    ports: tuple[int, ...] = USUAL_PORTS,
    timeout: float = 0.35,
    workers: int = 128,
    progress=None,
) -> dict:
    """Scan the local /24 for phone-camera servers.

    Returns ``{"local_ip", "scanned", "found": [...]}``.  This only talks to
    hosts on your own LAN and only requests the well-known camera paths.
    """
    me = local_ip()
    try:
        octets = me.split(".")
        base = ".".join(octets[:3])
    except (ValueError, IndexError):
        return {"local_ip": me, "scanned": 0, "found": [], "error": "no LAN address"}
    # Include our own address: the hub machine may also host a camera app, and
    # the ports scanned here never include the hub's own HTTP port.
    hosts = [f"{base}.{i}" for i in range(1, 255)]
    total_checks = len(hosts) * len(ports)

    open_ports: list[tuple[str, int]] = []
    with ThreadPoolExecutor(max_workers=workers) as pool:
        futures = {
            pool.submit(_port_open, host, port, timeout): (host, port)
            for host in hosts
            for port in ports
        }
        done = 0
        for future in as_completed(futures):
            done += 1
            if progress and done % 50 == 0:
                progress(done, len(futures))
            try:
                if future.result():
                    open_ports.append(futures[future])
            except Exception:
                pass

    found: list[dict] = []
    with ThreadPoolExecutor(max_workers=12) as pool:
        futures = {pool.submit(probe_camera, host, port): (host, port) for host, port in open_ports}
        for future in as_completed(futures):
            try:
                result = future.result()
            except Exception:
                result = None
            if result:
                found.append(result)
    found.sort(key=lambda item: (item["host"], item["port"]))
    return {
        "local_ip": me,
        "scanned": total_checks,
        "open_ports": len(open_ports),
        "found": found,
    }


def classify_url(url: str) -> str:
    """Guess how a URL should be consumed."""
    lowered = (url or "").lower()
    if lowered.startswith("rtsp://"):
        return "rtsp"
    if lowered.startswith("http://") or lowered.startswith("https://"):
        if re.search(r"\.(jpg|jpeg)(\?|$)", lowered):
            return "snapshot"
        return "mjpeg"
    raise ValueError("URL must start with http://, https:// or rtsp://")
