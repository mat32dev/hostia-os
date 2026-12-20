#!/usr/bin/env python3
"""OSB Cam hub: HTTP API + dashboard + WebSocket ingest + recording.

Run with ``python3 -m osbcam.hub`` (stdlib only; Pillow/ffmpeg optional).
"""

from __future__ import annotations

import argparse
import hmac
import json
import queue
import re
import secrets
import signal
import socket
import sys
import threading
import time
import traceback
import urllib.parse
import urllib.request
import webbrowser
from http.server import BaseHTTPRequestHandler, ThreadingHTTPServer
from pathlib import Path

from . import __version__
from .detect import PIL_AVAILABLE, MotionDetector
from .discovery import DISCOVERY_PORT, Beacon
from .mjpeg import (
    FrameBus,
    PullSource,
    classify_url,
    local_ip,
    local_ips,
    looks_like_jpeg,
    scan_lan,
)
from .store import ID_RE, Store, iso, now, safe_name
from .ws import OP_BINARY, OP_TEXT, ProtocolError, WebSocket

WEB_DIR = Path(__file__).with_name("web")
APP = "osbcam"
KINDS = ("node", "mjpeg", "snapshot", "rtsp")
MIME = {
    ".html": "text/html; charset=utf-8",
    ".js": "application/javascript; charset=utf-8",
    ".css": "text/css; charset=utf-8",
    ".svg": "image/svg+xml",
    ".png": "image/png",
    ".ico": "image/x-icon",
    ".json": "application/json",
    ".webmanifest": "application/manifest+json",
}


# ---------------------------------------------------------------------------
# Recording
# ---------------------------------------------------------------------------
class Recorder:
    """Append JPEG frames to hourly .mjpg files (playable in VLC/ffmpeg)."""

    def __init__(self, store: Store, cam_id: str, cam_name: str, auto: bool = False):
        self.dir = store.recordings_dir / f"{safe_name(cam_name)}-{safe_name(cam_id)}"
        self.dir.mkdir(parents=True, exist_ok=True)
        self.queue: queue.Queue = queue.Queue(maxsize=150)
        self.frames = 0
        self.bytes = 0
        self.dropped = 0
        self.auto = auto
        self.started = now()
        self._handle = None
        self._hour = ""
        self._thread = threading.Thread(target=self._run, name=f"rec-{cam_id}", daemon=True)
        self._thread.start()

    def push(self, frame: bytes) -> None:
        try:
            self.queue.put_nowait(frame)
        except queue.Full:
            self.dropped += 1

    def _run(self) -> None:
        while True:
            frame = self.queue.get()
            if frame is None:
                break
            try:
                self._write(frame)
            except OSError:
                pass
        self._close()

    def _write(self, frame: bytes) -> None:
        hour = time.strftime("%Y%m%d-%H", time.localtime())
        if hour != self._hour:
            self._close()
            self._hour = hour
            path = self.dir / f"{hour}.mjpg"
            self._handle = path.open("ab")
        assert self._handle is not None
        self._handle.write(frame)
        self.frames += 1
        self.bytes += len(frame)
        if self.frames % 25 == 0:
            self._handle.flush()

    def _close(self) -> None:
        if self._handle is not None:
            try:
                self._handle.flush()
                self._handle.close()
            except OSError:
                pass
            self._handle = None

    def close(self) -> None:
        try:
            self.queue.put_nowait(None)
        except queue.Full:
            try:
                self.queue.get_nowait()
                self.queue.put_nowait(None)
            except queue.Empty:
                pass
        self._close()

    def info(self) -> dict:
        return {
            "frames": self.frames,
            "bytes": self.bytes,
            "dropped": self.dropped,
            "dir": str(self.dir),
            "auto": self.auto,
        }


# ---------------------------------------------------------------------------
# Camera runtime
# ---------------------------------------------------------------------------
class Camera:
    def __init__(self, hub: "Hub", record: dict):
        self.hub = hub
        self.rec = record
        self.id: str = record["id"]
        self.bus = FrameBus()
        self.ws: WebSocket | None = None
        self.ws_lock = threading.RLock()
        self.source: PullSource | None = None
        self.recorder: Recorder | None = None
        self.status = "idle"
        self.detail = ""
        self.last_frame = 0.0
        self.frames = 0
        self.bytes = 0
        self.fps = 0.0
        self.width = int(record.get("width") or 0)
        self.height = 0
        self.facing = record.get("facing") or ""
        self.battery: float | None = None
        self.charging = None
        self.dropped = 0
        self.motion_score = 0.0
        self.last_motion = 0.0
        self.motion_count = 0
        self.auto_record_until = 0.0
        self.detector = MotionDetector(
            min_score=float(hub.config["motion"].get("min_score", 0.02))
        )
        self.started = now()
        self._fps_mark = now()
        self._fps_count = 0

    # -- basics ------------------------------------------------------------
    @property
    def name(self) -> str:
        return self.rec.get("name") or self.id

    @property
    def kind(self) -> str:
        return self.rec.get("kind") or "node"

    def online(self) -> bool:
        if not self.last_frame:
            return False
        stale = 8.0 if self.kind == "node" else 12.0
        return (now() - self.last_frame) < stale

    def status_label(self) -> str:
        if self.online():
            return "live"
        if self.status in ("error", "connecting"):
            return self.status
        if self.last_frame:
            return "stale"
        return "waiting"

    # -- frames ------------------------------------------------------------
    def ingest(self, data: bytes) -> None:
        if not looks_like_jpeg(data):
            return
        ts = now()
        self.last_frame = ts
        self.frames += 1
        self.bytes += len(data)
        self._fps_count += 1
        elapsed = ts - self._fps_mark
        if elapsed >= 2.0:
            self.fps = round(self._fps_count / elapsed, 1)
            self._fps_mark = ts
            self._fps_count = 0
        self.bus.publish(data)
        if self.recorder is not None:
            self.recorder.push(data)
        if self.kind != "node" and self.hub.motion_enabled() and PIL_AVAILABLE:
            score = self.detector.feed(data, ts)
            if self.detector.is_motion(score):
                self.hub.report_motion(self, float(score or 0.0), data)

    def on_source_status(self, status: str, detail: str) -> None:
        self.status = status
        self.detail = detail

    def attach_ws(self, ws: WebSocket) -> None:
        with self.ws_lock:
            self.ws = ws
        self.status = "live"

    def detach_ws(self, ws: WebSocket) -> None:
        with self.ws_lock:
            if self.ws is ws:
                self.ws = None
        if self.status == "live" and self.kind == "node":
            self.status = "waiting"

    def send_json(self, obj) -> bool:
        with self.ws_lock:
            ws = self.ws
        if ws is None:
            return False
        try:
            ws.send_json(obj)
            return True
        except (OSError, ProtocolError):
            return False

    def stop_source(self) -> None:
        if self.source is not None:
            self.source.stop()
            self.source = None
        self.status = "idle"

    def revoke(self, send_stop: bool = True) -> None:
        """Stop this camera entirely (deleted by the user, or hub shutdown)."""
        if send_stop:
            self.send_json({"type": "stop", "reason": "removed from hub"})
        with self.ws_lock:
            ws = self.ws
            self.ws = None
        if ws is not None:
            try:
                ws.close(1000)
            except OSError:
                pass
        self.stop_source()
        if self.recorder is not None:
            self.recorder.close()
            self.recorder = None
        self.bus.publish(b"")  # no-op guard for empty payloads

    # -- serialization -----------------------------------------------------
    def public(self) -> dict:
        rec = self.rec
        return {
            "id": self.id,
            "name": self.name,
            "kind": self.kind,
            "status": self.status_label(),
            "online": self.online(),
            "fps": self.fps,
            "frames": self.frames,
            "bytes": self.bytes,
            "width": self.width,
            "height": self.height,
            "facing": self.facing,
            "battery": self.battery,
            "charging": self.charging,
            "dropped": self.dropped,
            "last_frame": self.last_frame,
            "last_seen": iso(self.last_frame or rec.get("last_seen")),
            "record": bool(rec.get("record")),
            "recorder": self.recorder.info() if self.recorder else None,
            "quality": rec.get("quality"),
            "fps_target": rec.get("fps"),
            "url": rec.get("url") or "",
            "motion_score": round(self.motion_score, 4),
            "last_motion": iso(self.last_motion),
            "motion_count": self.motion_count,
            "detail": self.detail,
            "uptime": int(now() - self.started),
        }


# ---------------------------------------------------------------------------
# Hub
# ---------------------------------------------------------------------------
class Hub:
    def __init__(
        self,
        data_dir: str | Path,
        host: str = "0.0.0.0",
        port: int = 8099,
        token: str | None = None,
        no_auth: bool = False,
        name: str | None = None,
        verbose: bool = False,
    ):
        self.store = Store(Path(data_dir))
        self.config = self.store.config
        if name:
            self.config["name"] = name
        if token is not None:
            self.config["token"] = token
        self.store.save_config()
        self.token = "" if no_auth else (self.config.get("token") or "")
        self.host = host
        self.port = port
        self.verbose = verbose
        self.cams: dict[str, Camera] = {}
        self.lock = threading.RLock()
        self.started = now()
        self.httpd: ThreadingHTTPServer | None = None
        self._stop = threading.Event()
        self.site_url = f"http://{local_ip()}:{port}"
        self._load_cameras()
        self.beacon = Beacon(self.config["name"], port, ips=local_ips())
        self._threads: list[threading.Thread] = []
        self._start_maintenance()

    # -- auth --------------------------------------------------------------
    @property
    def auth_enabled(self) -> bool:
        return bool(self.token)

    def check_token(self, candidate: str | None) -> bool:
        if not self.auth_enabled:
            return True
        return hmac.compare_digest(candidate or "", self.token)

    def node_url(self, name: str = "", usb: bool = False, extra: dict | None = None) -> str:
        base = "http://localhost:%d" % self.port if usb else self.site_url
        params = {"token": self.token} if self.token else {}
        if name:
            params["name"] = name
        if extra:
            params.update(extra)
        query = urllib.parse.urlencode(params)
        return f"{base}/node" + (f"?{query}" if query else "")

    def dashboard_url(self) -> str:
        base = self.site_url
        return f"{base}/" + (f"?token={self.token}" if self.token else "")

    # -- cameras -----------------------------------------------------------
    def _load_cameras(self) -> None:
        for record in self.store.load_cameras():
            try:
                self._create_camera(record, start=True)
            except Exception:  # noqa: BLE001 - one bad record must not stop the hub
                if self.verbose:
                    traceback.print_exc()

    def _normalize(self, record: dict) -> dict:
        defaults = self.config.get("defaults", {})
        record.setdefault("kind", "node")
        record.setdefault("name", "Camera")
        record.setdefault("fps", defaults.get("fps", 10))
        record.setdefault("quality", defaults.get("quality", 0.6))
        record.setdefault("width", defaults.get("width", 640))
        record.setdefault("record", bool(self.config["recording"].get("auto_record")))
        record.setdefault("created", now())
        return record

    def _create_camera(self, record: dict, start: bool = True) -> Camera:
        record = self._normalize(dict(record))
        cam = Camera(self, record)
        with self.lock:
            self.cams[cam.id] = cam
        if start and cam.kind in ("mjpeg", "snapshot", "rtsp"):
            self._start_source(cam)
        if record.get("record"):
            self._start_recorder(cam, auto=False)
        return cam

    def _start_source(self, cam: Camera) -> None:
        cam.stop_source()
        if not cam.rec.get("url"):
            return
        cam.status = "connecting"
        cam.source = PullSource(
            cam.id,
            cam.kind,
            cam.rec["url"],
            on_frame=cam.ingest,
            on_status=cam.on_source_status,
            fps=float(cam.rec.get("fps") or 10),
        )
        cam.source.start()

    def _start_recorder(self, cam: Camera, auto: bool = False) -> None:
        if cam.recorder is not None:
            if auto:
                cam.recorder.auto = True
                cam.auto_record_until = now() + 30
            return
        cam.recorder = Recorder(self.store, cam.id, cam.name, auto=auto)
        if auto:
            cam.auto_record_until = now() + 30

    def _stop_recorder(self, cam: Camera) -> None:
        if cam.recorder is not None:
            cam.recorder.close()
            cam.recorder = None
        cam.auto_record_until = 0.0

    def list_cameras(self) -> list[Camera]:
        with self.lock:
            return sorted(self.cams.values(), key=lambda c: (c.kind != "node", c.rec.get("created", 0)))

    def next_name(self, kind: str = "node") -> str:
        used = {c.name for c in self.cams.values()}
        label = "Phone" if kind == "node" else "Camera"
        index = 1
        while f"{label} {index}" in used:
            index += 1
        return f"{label} {index}"

    def ensure_node_camera(self, cam_id: str, meta: dict) -> Camera:
        with self.lock:
            cam = self.cams.get(cam_id)
            if cam is not None and cam.kind != "node":
                cam_id = f"{cam_id}-n"
                cam = self.cams.get(cam_id)
            if cam is None:
                if not ID_RE.match(cam_id):
                    cam_id = "cam-" + secrets.token_hex(3)
                record = {
                    "id": cam_id,
                    "name": (meta.get("name") or "").strip()[:40] or self.next_name("node"),
                    "kind": "node",
                    "fps": self.config["defaults"]["fps"],
                    "quality": self.config["defaults"]["quality"],
                    "width": self.config["defaults"]["width"],
                    "record": bool(self.config["recording"].get("auto_record")),
                    "created": now(),
                }
                cam = self._create_camera(record, start=False)
            cam.rec["last_seen"] = now()
            if meta.get("width"):
                try:
                    cam.width = int(meta["width"])
                    cam.rec["width"] = cam.width
                except (TypeError, ValueError):
                    pass
            if meta.get("height"):
                try:
                    cam.height = int(meta["height"])
                except (TypeError, ValueError):
                    pass
            if meta.get("facing"):
                cam.facing = str(meta["facing"])[:20]
                cam.rec["facing"] = cam.facing
        self.persist()
        return cam

    def add_camera(
        self,
        name: str,
        url: str,
        kind: str | None = None,
        fps: float | None = None,
        record: bool = False,
    ) -> Camera:
        kind = kind if kind in KINDS else classify_url(url)
        if kind == "node":
            raise ValueError("node cameras register themselves; use a URL instead")
        record_dict = {
            "id": "cam-" + secrets.token_hex(3),
            "name": (name or "").strip()[:40] or self.next_name(kind),
            "kind": kind,
            "url": url,
            "fps": float(fps or self.config["defaults"]["fps"]),
            "quality": self.config["defaults"]["quality"],
            "width": self.config["defaults"]["width"],
            "record": bool(record),
            "created": now(),
        }
        cam = self._create_camera(record_dict, start=True)
        self.persist()
        return cam

    def update_camera(self, cam_id: str, changes: dict) -> Camera | None:
        cam = self.cams.get(cam_id)
        if cam is None:
            return None
        restart = False
        if "name" in changes:
            name = str(changes["name"]).strip()[:40]
            if name:
                cam.rec["name"] = name
        if "fps" in changes:
            try:
                cam.rec["fps"] = max(1.0, min(30.0, float(changes["fps"])))
            except (TypeError, ValueError):
                pass
        if "quality" in changes:
            try:
                cam.rec["quality"] = max(0.2, min(0.95, float(changes["quality"])))
            except (TypeError, ValueError):
                pass
        if "width" in changes:
            try:
                cam.rec["width"] = max(160, min(1920, int(changes["width"])))
            except (TypeError, ValueError):
                pass
        if "url" in changes and cam.kind != "node":
            url = str(changes["url"]).strip()
            if url and url != cam.rec.get("url"):
                cam.rec["url"] = url
                cam.rec["kind"] = classify_url(url)
                restart = True
        if "record" in changes:
            wanted = bool(changes["record"])
            cam.rec["record"] = wanted
            if wanted:
                self._start_recorder(cam)
                if cam.recorder is not None:
                    cam.recorder.auto = False
                    cam.auto_record_until = 0.0
            else:
                self._stop_recorder(cam)
        if restart:
            self._start_source(cam)
        elif cam.kind == "node":
            cam.send_json(
                {
                    "type": "config",
                    "fps": cam.rec.get("fps"),
                    "quality": cam.rec.get("quality"),
                    "width": cam.rec.get("width"),
                }
            )
        self.persist()
        return cam

    def remove_camera(self, cam_id: str) -> bool:
        with self.lock:
            cam = self.cams.pop(cam_id, None)
        if cam is None:
            return False
        cam.revoke()
        self.persist()
        return True

    def persist(self) -> None:
        with self.lock:
            records = [cam.rec for cam in self.cams.values()]
        try:
            self.store.save_cameras(records)
        except OSError:
            pass

    def list_recordings(self, limit: int = 100) -> list[dict]:
        root = self.store.recordings_dir
        clips = []
        try:
            for path in root.rglob("*.mjpg"):
                try:
                    stat = path.stat()
                except OSError:
                    continue
                rel = path.relative_to(root)
                clips.append({
                    "file": rel.as_posix(),
                    "size": stat.st_size,
                    "ts": stat.st_mtime,
                    "iso": iso(stat.st_mtime),
                    "url": "/media/recordings/" + rel.as_posix(),
                })
        except OSError:
            pass
        clips.sort(key=lambda item: item["ts"], reverse=True)
        return clips[: max(1, limit)]

    # -- motion ------------------------------------------------------------
    def motion_enabled(self) -> bool:
        return bool(self.config["motion"].get("enabled", True))

    def report_motion(self, cam: Camera, score: float, jpeg: bytes | None = None) -> dict | None:
        cfg = self.config["motion"]
        if not cfg.get("enabled", True):
            return None
        ts = now()
        cooldown = float(cfg.get("cooldown_s", 20))
        if ts - cam.last_motion < cooldown:
            cam.motion_score = max(cam.motion_score, float(score))
            return None
        cam.last_motion = ts
        cam.motion_score = float(score)
        cam.motion_count += 1
        event = self.store.add_event(cam.id, cam.name, score, jpeg or cam.bus.latest()[1])
        if self.config["recording"].get("auto_record_events") and cam.recorder is None:
            self._start_recorder(cam, auto=True)
        threading.Thread(target=self._notify, args=(cam, event), daemon=True).start()
        return event

    def _notify(self, cam: Camera, event: dict) -> None:
        cfg = self.config.get("notify", {})
        payload = {
            "app": APP,
            "event": "motion",
            "camera": cam.id,
            "name": cam.name,
            "score": event.get("score"),
            "at": event.get("iso"),
            "snapshot": f"{self.site_url}/api/cams/{cam.id}/snapshot.jpg"
            + (f"?token={self.token}" if self.token else ""),
            "stream": f"{self.site_url}/api/cams/{cam.id}/stream.mjpg"
            + (f"?token={self.token}" if self.token else ""),
        }
        webhook = (cfg.get("webhook") or "").strip()
        if webhook:
            try:
                request = urllib.request.Request(
                    webhook,
                    data=json.dumps(payload).encode(),
                    headers={"Content-Type": "application/json", "User-Agent": "OSBCam/1.0"},
                )
                urllib.request.urlopen(request, timeout=6).close()
            except Exception as exc:  # noqa: BLE001 - notification is best effort
                if self.verbose:
                    print(f"[notify] webhook failed: {exc}", file=sys.stderr)
        topic = (cfg.get("ntfy_topic") or "").strip()
        if topic:
            url = topic if topic.startswith("http") else f"https://ntfy.sh/{topic}"
            try:
                request = urllib.request.Request(
                    url,
                    data=f"Motion on {cam.name} ({event.get('iso')})".encode(),
                    headers={
                        "Title": f"OSB Cam: {cam.name}",
                        "Tags": "camera,warning",
                        "User-Agent": "OSBCam/1.0",
                    },
                )
                urllib.request.urlopen(request, timeout=6).close()
            except Exception as exc:  # noqa: BLE001
                if self.verbose:
                    print(f"[notify] ntfy failed: {exc}", file=sys.stderr)

    # -- state -------------------------------------------------------------
    def state(self) -> dict:
        cams = [cam.public() for cam in self.list_cameras()]
        return {
            "hub": {
                "name": self.config["name"],
                "version": __version__,
                "uptime": int(now() - self.started),
                "url": self.site_url,
                "port": self.port,
                "lan": local_ips(),
                "auth": self.auth_enabled,
                "discovery_port": DISCOVERY_PORT,
                "motion_engine": "node+hub" if PIL_AVAILABLE else "node-only",
                "config": self.public_config(),
            },
            "cams": cams,
            "events": self.store.recent_events(30),
            "storage": self.store.storage(),
            "online": sum(1 for cam in cams if cam["online"]),
        }

    def public_config(self) -> dict:
        config = json.loads(json.dumps(self.config))
        config["token"] = "***" if self.token else ""
        config["auth_enabled"] = self.auth_enabled
        return config

    def apply_config(self, changes: dict) -> dict:
        allowed = {"name", "recording", "motion", "notify", "defaults"}
        for key in allowed:
            if key not in changes:
                continue
            if key == "name":
                name = str(changes["name"]).strip()[:60]
                if name:
                    self.config["name"] = name
                    self.beacon.name = name
            elif isinstance(changes[key], dict):
                self.config[key].update(
                    {k: v for k, v in changes[key].items() if k in self.config[key]}
                )
        # Sanity limits
        rec = self.config["recording"]
        rec["retention_days"] = max(0.0, min(365.0, float(rec.get("retention_days", 7))))
        self.config["motion"]["cooldown_s"] = max(2.0, min(3600.0, float(self.config["motion"].get("cooldown_s", 20))))
        min_score = max(0.002, min(0.9, float(self.config["motion"].get("min_score", 0.02))))
        self.config["motion"]["min_score"] = min_score
        for cam in self.list_cameras():
            cam.detector.min_score = min_score
        self.store.save_config()
        return self.public_config()

    # -- maintenance -------------------------------------------------------
    def _start_maintenance(self) -> None:
        thread = threading.Thread(target=self._maintenance_loop, name="maintenance", daemon=True)
        thread.start()
        self._threads.append(thread)

    def _maintenance_loop(self) -> None:
        last_cleanup = 0.0
        while not self._stop.wait(2.0):
            try:
                for cam in self.list_cameras():
                    if (
                        cam.recorder is not None
                        and not cam.rec.get("record")
                        and cam.auto_record_until
                        and now() > cam.auto_record_until
                    ):
                        self._stop_recorder(cam)
                if now() - last_cleanup > 600:
                    last_cleanup = now()
                    retention = float(self.config["recording"].get("retention_days", 7))
                    self.store.cleanup(retention)
            except Exception:  # noqa: BLE001 - never let maintenance die
                if self.verbose:
                    traceback.print_exc()

    # -- server ------------------------------------------------------------
    def serve_forever(self) -> None:
        handler = make_handler(self)
        self.httpd = ThreadingHTTPServer((self.host, self.port), handler)
        self.httpd.daemon_threads = True
        self.httpd.allow_reuse_address = True
        self.beacon.start()
        self._print_banner()
        try:
            self.httpd.serve_forever(poll_interval=0.5)
        finally:
            self.shutdown()

    def shutdown(self) -> None:
        self._stop.set()
        self.beacon.stop()
        for cam in self.list_cameras():
            # Do not tell phones to stop: they should reconnect when the hub is
            # back up.  Only release their sockets and files.
            cam.revoke(send_stop=False)
        if self.httpd is not None:
            threading.Thread(target=self.httpd.shutdown, daemon=True).start()

    def _print_banner(self) -> None:
        print("")
        print(f"  {self.config['name']}  (OSB Cam {__version__})")
        print("  " + "-" * 58)
        print(f"  Dashboard : {self.dashboard_url()}")
        print(f"  Phone node: {self.node_url('Phone 1')}")
        print(f"  USB node  : adb reverse tcp:{self.port} tcp:{self.port}")
        print(f"              then {self.node_url('Phone 1', usb=True)}")
        print(f"  Discovery : udp/{DISCOVERY_PORT}  (tools/find-hub.py)")
        print(f"  Data      : {self.store.dir}")
        print(f"  Motion    : {'hub+node' if PIL_AVAILABLE else 'node only (pip install pillow for hub-side)'}")
        print("  " + "-" * 58)
        print("  LAN addresses:", ", ".join(local_ips()) or "unknown")
        print("")
        sys.stdout.flush()


# ---------------------------------------------------------------------------
# HTTP request handler
# ---------------------------------------------------------------------------
def make_handler(hub: Hub):
    class Handler(BaseHTTPRequestHandler):
        server_version = f"OSBCam/{__version__}"
        protocol_version = "HTTP/1.1"

        # ---- logging ----------------------------------------------------
        def log_message(self, fmt: str, *args) -> None:
            if self.hub.verbose:
                sys.stderr.write("[%s] %s\n" % (self.log_date_time_string(), fmt % args))

        # ---- small helpers ----------------------------------------------
        def _cookie(self, name: str) -> str | None:
            raw = self.headers.get("Cookie") or ""
            for part in raw.split(";"):
                key, _, value = part.strip().partition("=")
                if key == name:
                    return value
            return None

        def _token(self, query: dict) -> str | None:
            values = query.get("token") or []
            return (
                (values[0] if values else None)
                or self.headers.get("X-OSB-Token")
                or self._cookie("osb_token")
            )

        def _allowed(self, query: dict) -> bool:
            return self.hub.check_token(self._token(query))

        def _set_cookie(self) -> None:
            if self.hub.auth_enabled:
                self._extra_headers.append(
                    ("Set-Cookie", f"osb_token={self.hub.token}; Path=/; SameSite=Lax")
                )

        def _json(self, obj, status: int = 200) -> None:
            body = json.dumps(obj).encode("utf-8")
            self._send(body, "application/json", status)

        def _send(self, body: bytes, ctype: str, status: int = 200, cache: str = "no-store") -> None:
            self.send_response(status)
            self.send_header("Content-Type", ctype)
            self.send_header("Content-Length", str(len(body)))
            self.send_header("Cache-Control", cache)
            for key, value in self._extra_headers:
                self.send_header(key, value)
            self.end_headers()
            if self.command != "HEAD":
                try:
                    self.wfile.write(body)
                except (BrokenPipeError, ConnectionResetError):
                    pass

        def _error(self, status: int, message: str) -> None:
            self._json({"ok": False, "error": message}, status)

        def _file(self, name: str, ctype: str | None = None) -> None:
            path = (WEB_DIR / name).resolve()
            if not path.is_file() or WEB_DIR.resolve() not in path.parents:
                return self._error(404, "not found")
            ctype = ctype or MIME.get(path.suffix, "application/octet-stream")
            try:
                body = path.read_bytes()
            except OSError:
                return self._error(500, "cannot read file")
            cache = "no-cache" if path.suffix in (".html", ".js", ".css") else "public, max-age=3600"
            self._send(body, ctype, 200, cache)

        def _body_json(self) -> dict:
            try:
                length = int(self.headers.get("Content-Length") or 0)
            except ValueError:
                length = 0
            if length <= 0:
                return {}
            if length > 2 * 1024 * 1024:
                raise ValueError("body too large")
            raw = self.rfile.read(length)
            try:
                data = json.loads(raw.decode("utf-8"))
            except ValueError as exc:
                raise ValueError("invalid JSON body") from exc
            if not isinstance(data, dict):
                raise ValueError("JSON body must be an object")
            return data

        def _request(self) -> tuple[str, dict]:
            parsed = urllib.parse.urlsplit(self.path)
            return urllib.parse.unquote(parsed.path), urllib.parse.parse_qs(parsed.query)

        # ---- HTTP verbs --------------------------------------------------
        def do_GET(self) -> None:  # noqa: N802
            self._extra_headers: list[tuple[str, str]] = []
            try:
                self._route_get()
            except (BrokenPipeError, ConnectionResetError):
                self.close_connection = True
            except Exception as exc:  # noqa: BLE001
                if self.hub.verbose:
                    traceback.print_exc()
                try:
                    self._error(500, f"{type(exc).__name__}: {exc}")
                except Exception:
                    pass

        def do_HEAD(self) -> None:  # noqa: N802
            self.do_GET()

        def do_POST(self) -> None:  # noqa: N802
            self._extra_headers = []
            try:
                self._route_post()
            except (BrokenPipeError, ConnectionResetError):
                self.close_connection = True
            except ValueError as exc:
                self._error(400, str(exc))
            except Exception as exc:  # noqa: BLE001
                if self.hub.verbose:
                    traceback.print_exc()
                try:
                    self._error(500, f"{type(exc).__name__}: {exc}")
                except Exception:
                    pass

        def do_DELETE(self) -> None:  # noqa: N802
            self._extra_headers = []
            try:
                self._route_delete()
            except Exception as exc:  # noqa: BLE001
                if self.hub.verbose:
                    traceback.print_exc()
                self._error(500, str(exc))

        # ---- GET routes --------------------------------------------------
        def _route_get(self) -> None:
            hub = self.hub
            path, query = self._request()

            if path == "/health":
                return self._json(
                    {
                        "ok": True,
                        "app": APP,
                        "name": hub.config["name"],
                        "version": __version__,
                        "auth": hub.auth_enabled,
                        "uptime": int(now() - hub.started),
                        "cams": len(hub.cams),
                    }
                )
            if path == "/favicon.ico":
                self.send_response(204)
                self.send_header("Content-Length", "0")
                self.end_headers()
                return
            if path.startswith("/static/"):
                return self._static(path[len("/static/") :])
            if path in ("/", "/index.html", "/dashboard"):
                if not self._allowed(query):
                    return self._token_page()
                self._set_cookie()
                return self._file("dashboard.html")
            if path in ("/node", "/node/", "/node.html"):
                if not self._allowed(query):
                    return self._token_page(node=True)
                self._set_cookie()
                return self._file("node.html")
            if path == "/node-sw.js":
                return self._file("node-sw.js")
            if path == "/api/ping":
                return self._json(
                    {"ok": True, "app": APP, "name": hub.config["name"], "version": __version__}
                )
            if path.startswith("/media/recordings/"):
                if not self._allowed(query):
                    return self._error(401, "invalid token")
                return self._media_recording(path[len("/media/recordings/") :])
            if path.startswith("/media/events/"):
                if not self._allowed(query):
                    return self._error(401, "invalid token")
                event_id = path[len("/media/events/") :].removesuffix(".jpg")
                thumb = hub.store.thumb_path(event_id)
                if thumb is None:
                    return self._error(404, "no event image")
                return self._send(thumb.read_bytes(), "image/jpeg", 200, "public, max-age=86400")
            if path.startswith("/api/"):
                if not self._allowed(query):
                    return self._error(401, "invalid token")
                return self._api_get(path, query)
            if path.startswith("/ws/"):
                if not self._allowed(query):
                    return self._error(401, "invalid token")
                if path == "/ws/node":
                    return self._node_ws(query)
                return self._error(404, "unknown websocket endpoint")
            return self._error(404, "not found")

        def _media_recording(self, relative: str) -> None:
            root = self.hub.store.recordings_dir.resolve()
            target = (root / relative).resolve()
            if root not in target.parents or target.suffix != ".mjpg" or not target.is_file():
                return self._error(404, "no such recording")
            try:
                stat = target.stat()
            except OSError:
                return self._error(404, "no such recording")
            self.send_response(200)
            self.send_header("Content-Type", "video/x-motion-jpeg")
            self.send_header("Content-Length", str(stat.st_size))
            self.send_header("Content-Disposition", f'attachment; filename="{target.name}"')
            self.send_header("Cache-Control", "no-store")
            for key, value in self._extra_headers:
                self.send_header(key, value)
            self.end_headers()
            try:
                with target.open("rb") as handle:
                    while True:
                        chunk = handle.read(256 * 1024)
                        if not chunk:
                            break
                        self.wfile.write(chunk)
            except (BrokenPipeError, ConnectionResetError, OSError):
                pass

        def _static(self, name: str) -> None:
            if not re.match(r"^[A-Za-z0-9_.-]+$", name):
                return self._error(404, "not found")
            return self._file(name)

        def _api_get(self, path: str, query: dict) -> None:
            hub = self.hub
            if path == "/api/state":
                return self._json(hub.state())
            if path == "/api/cams":
                return self._json({"cams": [cam.public() for cam in hub.list_cameras()]})
            if path == "/api/events":
                try:
                    limit = max(1, min(200, int(query.get("limit", ["40"])[0])))
                except ValueError:
                    limit = 40
                return self._json({"events": hub.store.recent_events(limit)})
            if path == "/api/config":
                return self._json(hub.public_config())
            if path == "/api/storage":
                return self._json(hub.store.storage())
            if path == "/api/recordings":
                return self._json({"clips": hub.list_recordings(limit=100)})
            if path == "/api/provision":
                name = (query.get("name") or ["Phone 1"])[0][:40]
                data = {
                    "site_url": hub.site_url,
                    "token": hub.token,
                    "name": name,
                    "lan": local_ips(),
                    "usb": {
                        "reverse": f"adb reverse tcp:{hub.port} tcp:{hub.port}",
                        "url": hub.node_url(name, usb=True),
                    },
                    "wifi": {"url": hub.node_url(name)},
                    "app_mode": {
                        "hint": "Or install IP Webcam on the phone; the hub can find it with a LAN scan.",
                        "scan_api": "/api/scan",
                    },
                }
                return self._json(data)
            if path == "/api/scan":
                ports = query.get("ports")
                port_list = None
                if ports:
                    try:
                        port_list = tuple(int(p) for p in ports[0].split(",") if p.strip())[:8]
                    except ValueError:
                        port_list = None
                result = scan_lan(port_list) if port_list else scan_lan()
                existing = {cam.rec.get("url") for cam in hub.list_cameras()}
                for item in result.get("found", []):
                    item["already_added"] = item["url"] in existing
                return self._json(result)
            match = re.match(r"^/api/cams/([A-Za-z0-9_-]{4,80})(?:/([a-z.]+))?$", path)
            if match:
                cam = hub.cams.get(match.group(1))
                action = match.group(2)
                if cam is None:
                    return self._error(404, "no such camera")
                if action is None:
                    return self._json(cam.public())
                if action == "stream.mjpg":
                    return self._stream(cam)
                if action in ("latest.jpg", "snapshot.jpg"):
                    _, frame = cam.bus.latest()
                    if not frame:
                        return self._error(404, "no frame yet")
                    return self._send(frame, "image/jpeg", 200, "no-store")
                if action == "events":
                    events = [e for e in hub.store.recent_events(200) if e.get("cam") == cam.id]
                    return self._json({"events": events})
                return self._error(404, "unknown camera action")
            return self._error(404, "not found")

        # ---- POST routes -------------------------------------------------
        def _route_post(self) -> None:
            hub = self.hub
            path, query = self._request()
            if not self._allowed(query):
                return self._error(401, "invalid token")
            if path == "/api/cams":
                data = self._body_json()
                url = str(data.get("url") or "").strip()
                if not url:
                    raise ValueError("url is required")
                cam = hub.add_camera(
                    name=str(data.get("name") or ""),
                    url=url,
                    kind=data.get("kind") if data.get("kind") in KINDS else None,
                    fps=data.get("fps"),
                    record=bool(data.get("record")),
                )
                return self._json({"ok": True, "cam": cam.public()}, 201)
            if path == "/api/config":
                return self._json({"ok": True, "config": hub.apply_config(self._body_json())})
            if path == "/api/events/clear":
                hub.store.clear_events()
                return self._json({"ok": True})
            if path == "/api/scan":
                return self._api_get(path, query)
            match = re.match(r"^/api/cams/([A-Za-z0-9_-]{4,80})$", path)
            if match:
                cam = hub.update_camera(match.group(1), self._body_json())
                if cam is None:
                    return self._error(404, "no such camera")
                return self._json({"ok": True, "cam": cam.public()})
            match = re.match(r"^/api/cams/([A-Za-z0-9_-]{4,80})/([a-z]+)$", path)
            if match:
                cam = hub.cams.get(match.group(1))
                action = match.group(2)
                if cam is None:
                    return self._error(404, "no such camera")
                if action == "snapshot":
                    _, frame = cam.bus.latest()
                    if not frame:
                        return self._error(409, "no frame yet")
                    name = hub.store.save_snapshot(cam.id, cam.name, frame)
                    return self._json({"ok": True, "file": name})
                if action == "control":
                    data = self._body_json()
                    command = data.get("action")
                    if command == "config":
                        hub.update_camera(cam.id, data.get("config") or {})
                    elif command == "stop":
                        cam.revoke()
                    else:
                        return self._error(400, "unknown control action")
                    return self._json({"ok": True, "cam": cam.public()})
                if action == "record":
                    data = self._body_json()
                    hub.update_camera(cam.id, {"record": bool(data.get("enabled"))})
                    return self._json({"ok": True, "cam": cam.public()})
                return self._error(404, "unknown camera action")
            return self._error(404, "not found")

        def _route_delete(self) -> None:
            hub = self.hub
            path, query = self._request()
            if not self._allowed(query):
                return self._error(401, "invalid token")
            match = re.match(r"^/api/cams/([A-Za-z0-9_-]{4,80})$", path)
            if match and hub.remove_camera(match.group(1)):
                return self._json({"ok": True})
            return self._error(404, "no such camera")

        # ---- streaming ---------------------------------------------------
        def _stream(self, cam: Camera) -> None:
            self.send_response(200)
            self.send_header("Content-Type", "multipart/x-mixed-replace; boundary=frame")
            self.send_header("Cache-Control", "no-store")
            self.send_header("Pragma", "no-cache")
            self.send_header("Connection", "close")
            for key, value in self._extra_headers:
                self.send_header(key, value)
            self.end_headers()
            self.close_connection = True
            try:
                self.connection.settimeout(30)
            except OSError:
                pass
            sub = cam.bus.subscribe()
            try:
                while True:
                    try:
                        _, frame = sub.get(timeout=5.0)
                    except queue.Empty:
                        if not cam.online():
                            break
                        continue
                    header = (
                        b"--frame\r\nContent-Type: image/jpeg\r\nContent-Length: "
                        + str(len(frame)).encode()
                        + b"\r\n\r\n"
                    )
                    self.wfile.write(header + frame + b"\r\n")
                    self.wfile.flush()
            except (BrokenPipeError, ConnectionResetError, socket.timeout, OSError):
                pass
            finally:
                cam.bus.unsubscribe(sub)
                self.close_connection = True

        # ---- node websocket ---------------------------------------------
        def _node_ws(self, query: dict) -> None:
            hub = self.hub
            ws = WebSocket(self.rfile, self.wfile, max_payload=8 * 1024 * 1024)
            if not ws.handshake(self.headers):
                return self._error(400, "websocket handshake required")
            self.close_connection = True
            try:
                self.connection.settimeout(45)
            except OSError:
                pass

            def q(name: str, default: str = "") -> str:
                values = query.get(name) or []
                return (values[0] if values else default) or default

            meta = {
                "name": q("name"),
                "width": q("width"),
                "height": q("height"),
                "facing": q("facing"),
            }
            cam_id = q("id") or "cam-" + secrets.token_hex(3)
            if not ID_RE.match(cam_id):
                cam_id = "cam-" + secrets.token_hex(3)
            cam = hub.ensure_node_camera(cam_id, meta)
            cam.attach_ws(ws)
            cam.status = "live"
            cam.detail = ""
            try:
                ws.send_json(
                    {
                        "type": "welcome",
                        "cam": cam.public(),
                        "config": {
                            "fps": cam.rec.get("fps"),
                            "quality": cam.rec.get("quality"),
                            "width": cam.rec.get("width"),
                        },
                        "hub": {
                            "name": hub.config["name"],
                            "version": __version__,
                            "uptime": int(now() - hub.started),
                        },
                    }
                )
                while not ws.closed:
                    message = ws.recv()
                    if message is None:
                        break
                    opcode, payload = message
                    if opcode == OP_BINARY:
                        try:
                            cam.ingest(payload)
                        except Exception:  # noqa: BLE001 - never drop the phone for one frame
                            if hub.verbose:
                                traceback.print_exc()
                    elif opcode == OP_TEXT:
                        try:
                            self._node_text(cam, payload)
                        except Exception:  # noqa: BLE001
                            if hub.verbose:
                                traceback.print_exc()
            except (ProtocolError, OSError):
                pass
            finally:
                cam.detach_ws(ws)
                hub.persist()

        def _node_text(self, cam: Camera, payload: bytes) -> None:
            try:
                data = json.loads(payload.decode("utf-8"))
            except (ValueError, UnicodeDecodeError):
                return
            if not isinstance(data, dict):
                return
            kind = data.get("type")
            if kind == "stat":
                try:
                    cam.fps = float(data.get("fps") or cam.fps)
                except (TypeError, ValueError):
                    pass
                battery = data.get("battery")
                if isinstance(battery, (int, float)):
                    cam.battery = round(float(battery), 2)
                if "charging" in data:
                    cam.charging = bool(data["charging"])
                try:
                    cam.dropped = int(data.get("dropped") or cam.dropped)
                except (TypeError, ValueError):
                    pass
                if data.get("width") and data.get("height"):
                    try:
                        cam.width = int(data["width"])
                        cam.height = int(data["height"])
                    except (TypeError, ValueError):
                        pass
                if data.get("facing"):
                    cam.facing = str(data["facing"])[:20]
                    cam.rec["facing"] = cam.facing
                cam.status = "live"
            elif kind == "motion":
                try:
                    score = float(data.get("score") or 0.0)
                except (TypeError, ValueError):
                    score = 0.0
                self.hub.report_motion(cam, score)
            elif kind == "hello":
                if data.get("model") and not cam.rec.get("model"):
                    cam.rec["model"] = str(data["model"])[:60]
                    self.hub.persist()
            elif kind == "bye":
                cam.status = "waiting"

        # ---- token page ---------------------------------------------------
        def _token_page(self, node: bool = False) -> None:
            body = """<!doctype html><meta charset="utf-8">
<title>OSB Cam - token required</title>
<style>body{font-family:system-ui;background:#0d1117;color:#e6edf3;padding:40px;max-width:640px;margin:auto}
code{background:#161b22;padding:2px 6px;border-radius:4px;color:#7ee787}</style>
<h1>Token required</h1>
<p>Open this page with the token printed by the hub, for example:</p>
<pre><code>%s</code></pre>
<p>Lost the token? Look at <code>data/config.json</code> on the hub machine, or restart with
<code>--no-auth</code>.</p>
"""
            url = self.hub.dashboard_url()
            self._send(
                (body % url if not node else body % self.hub.node_url("Phone 1")).encode("utf-8"),
                "text/html; charset=utf-8",
                401,
            )

    Handler.hub = hub  # type: ignore[attr-defined]
    return Handler


# ---------------------------------------------------------------------------
# CLI
# ---------------------------------------------------------------------------
def parse_args(argv: list[str] | None = None) -> argparse.Namespace:
    parser = argparse.ArgumentParser(
        prog="osbcam-hub",
        description="Turn broken-screen phones into smart IP cameras on your LAN.",
    )
    parser.add_argument("--host", default="0.0.0.0", help="bind address (default 0.0.0.0)")
    parser.add_argument("--port", type=int, default=8099, help="HTTP port (default 8099)")
    parser.add_argument("--data", default="data", help="data directory (default ./data)")
    parser.add_argument("--name", default=None, help="hub name shown on the dashboard")
    parser.add_argument("--token", default=None, help="override the saved access token")
    parser.add_argument("--no-auth", action="store_true", help="disable token auth (trusted LAN only)")
    parser.add_argument("--open", action="store_true", help="open the dashboard in a browser")
    parser.add_argument("--verbose", action="store_true", help="log every HTTP request")
    return parser.parse_args(argv)


def main(argv: list[str] | None = None) -> int:
    args = parse_args(argv)
    hub = Hub(
        data_dir=args.data,
        host=args.host,
        port=args.port,
        token=args.token,
        no_auth=args.no_auth,
        name=args.name,
        verbose=args.verbose,
    )

    def _stop(signum, frame):  # noqa: ARG001
        print("\n[osbcam] shutting down...", file=sys.stderr)
        hub.shutdown()

    for sig in (signal.SIGINT, signal.SIGTERM):
        try:
            signal.signal(sig, _stop)
        except (ValueError, OSError):
            pass

    if args.open:
        threading.Timer(1.0, lambda: webbrowser.open(hub.dashboard_url())).start()

    try:
        hub.serve_forever()
    except KeyboardInterrupt:
        hub.shutdown()
    except OSError as exc:
        print(f"[osbcam] cannot start server: {exc}", file=sys.stderr)
        return 1
    return 0


if __name__ == "__main__":
    sys.exit(main())
