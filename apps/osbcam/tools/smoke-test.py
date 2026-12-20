#!/usr/bin/env python3
"""Hub smoke test: everything except the browser.

Starts a real hub, a simulated phone node (WebSocket) and a simulated IP Webcam
(MJPEG), then exercises auth, ingest, MJPEG output, motion events, webhooks,
recording, snapshots, settings, discovery and deletion.

    python3 tools/smoke-test.py
"""

from __future__ import annotations

import argparse
import json
import os
import shutil
import socket
import subprocess
import sys
import tempfile
import threading
import time
import urllib.error
import urllib.request
from http.server import BaseHTTPRequestHandler, ThreadingHTTPServer
from pathlib import Path

ROOT = Path(__file__).resolve().parents[1]
sys.path.insert(0, str(ROOT))

from osbcam.detect import PIL_AVAILABLE, MotionDetector  # noqa: E402
from osbcam.discovery import listen  # noqa: E402
from osbcam.mjpeg import classify_url, probe_camera  # noqa: E402

TOKEN = "smoketest-token"


def free_port(start: int = 18200) -> int:
    for port in range(start, start + 80):
        with socket.socket(socket.AF_INET, socket.SOCK_STREAM) as sock:
            try:
                sock.bind(("127.0.0.1", port))
                return port
            except OSError:
                continue
    raise RuntimeError("no free port")


def request(base: str, path: str, method: str = "GET", body=None,
            token: str | None = TOKEN, timeout: float = 15.0):
    data = None
    headers = {"Content-Type": "application/json"}
    if token:
        headers["X-OSB-Token"] = token
    if body is not None:
        data = json.dumps(body).encode()
    req = urllib.request.Request(base + path, data=data, method=method, headers=headers)
    with urllib.request.urlopen(req, timeout=timeout) as response:
        raw = response.read()
        return response.status, raw


def get_json(base: str, path: str, **kwargs):
    status, raw = request(base, path, **kwargs)
    return status, json.loads(raw)


def jpeg_ok(data: bytes) -> bool:
    return bool(data) and data.startswith(b"\xff\xd8") and data.rstrip().endswith(b"\xff\xd9")


def wait_until(predicate, timeout: float, interval: float = 0.3):
    deadline = time.time() + timeout
    while time.time() < deadline:
        try:
            value = predicate()
        except Exception:  # noqa: BLE001
            value = None
        if value:
            return value
        time.sleep(interval)
    return None


class WebhookCapture(BaseHTTPRequestHandler):
    events: list = []
    lock = threading.Lock()

    def log_message(self, fmt, *args):  # noqa: N802
        pass

    def do_POST(self):  # noqa: N802
        length = int(self.headers.get("Content-Length") or 0)
        payload = self.rfile.read(length)
        with self.lock:
            self.events.append(payload)
        self.send_response(200)
        self.send_header("Content-Length", "2")
        self.end_headers()
        self.wfile.write(b"ok")


def main(argv=None) -> int:
    parser = argparse.ArgumentParser(description="OSB Cam hub smoke test")
    parser.add_argument("--keep", action="store_true")
    args = parser.parse_args(argv)

    failures: list[str] = []

    def check(condition, label: str, extra: str = "") -> None:
        print(("  PASS  " if condition else "  FAIL  ") + label + (f"  [{extra}]" if extra and not condition else ""))
        if not condition:
            failures.append(label)

    hub_port = free_port()
    sim_port = free_port(hub_port + 20)
    hook_port = free_port(sim_port + 20)
    base = f"http://127.0.0.1:{hub_port}"
    tmp = Path(tempfile.mkdtemp(prefix="osbcam-smoke-"))
    data_dir = tmp / "data"
    processes: list[subprocess.Popen] = []

    # Webhook receiver.
    WebhookCapture.events = []
    hook = ThreadingHTTPServer(("127.0.0.1", hook_port), WebhookCapture)
    hook.daemon_threads = True
    threading.Thread(target=hook.serve_forever, daemon=True).start()

    try:
        print(f"hub: {base}")
        hub = subprocess.Popen(
            [sys.executable, "-m", "osbcam.hub", "--port", str(hub_port),
             "--data", str(data_dir), "--name", "Smoke Hub", "--token", TOKEN],
            cwd=str(ROOT), stdout=subprocess.DEVNULL, stderr=subprocess.DEVNULL,
        )
        processes.append(hub)
        if not wait_until(lambda: request(base, "/health", token=None)[0] == 200, 15):
            check(False, "hub started")
            return 1
        check(True, "hub started")

        # ---------------------------------------------------------- auth
        try:
            request(base, "/api/state", token=None)
            code = 200
        except urllib.error.HTTPError as exc:
            code = exc.code
        check(code == 401, "API rejects missing token", str(code))
        try:
            request(base, "/api/state", token="wrong")
            code = 200
        except urllib.error.HTTPError as exc:
            code = exc.code
        check(code == 401, "API rejects wrong token", str(code))
        status, state = get_json(base, "/api/state")
        check(status == 200 and state["hub"]["name"] == "Smoke Hub", "API accepts correct token")
        check(state["hub"]["auth"] is True, "auth reported as enabled")
        check(state["hub"]["config"]["token"] == "***", "token is not exposed in /api/config")

        # ------------------------------------------------------ static UI
        status, page = request(base, "/")
        check(status == 200 and b"OSB Cam" in page, "dashboard HTML served")
        status, page = request(base, "/node?token=" + TOKEN)
        check(status == 200 and b"OSB Cam Node" in page, "node HTML served")
        status, page = request(base, "/static/node.js")
        check(status == 200 and b"getUserMedia" in page, "node.js served")

        # --------------------------------------------------- provision API
        status, prov = get_json(base, "/api/provision?name=Test")
        check(prov["usb"]["url"].startswith("http://localhost:"), "provision gives USB localhost URL")
        check("token=" in prov["wifi"]["url"], "provision gives tokenised Wi-Fi URL")

        # ----------------------------------------------------- pull source
        sim = subprocess.Popen(
            [sys.executable, "tools/sim-phone.py", "--port", str(sim_port), "--fps", "10"],
            cwd=str(ROOT), stdout=subprocess.DEVNULL, stderr=subprocess.DEVNULL,
        )
        processes.append(sim)
        found = wait_until(lambda: probe_camera("127.0.0.1", sim_port), 10)
        check(bool(found and found["kind"] == "mjpeg"), "local camera probe finds MJPEG source")
        check(classify_url("rtsp://x/y") == "rtsp", "URL classifier: rtsp")
        check(classify_url("http://x/shot.jpg") == "snapshot", "URL classifier: snapshot")

        status, created = get_json(
            base, "/api/cams", method="POST",
            body={"name": "Pull Cam", "url": f"http://127.0.0.1:{sim_port}/video", "fps": 10},
        )
        pull_id = created["cam"]["id"]
        check(status == 201 and created["cam"]["kind"] == "mjpeg", "camera can be added by URL")
        ok = wait_until(lambda: (lambda s: next(
            (c for c in s["cams"] if c["id"] == pull_id and c["frames"] >= 10), None
        ))(get_json(base, "/api/state")[1]), 15)
        check(bool(ok), "pull camera receives frames")
        status, frame = request(base, f"/api/cams/{pull_id}/latest.jpg")
        check(jpeg_ok(frame), "pull camera latest.jpg is valid JPEG")

        status, scan = get_json(base, f"/api/scan?ports={sim_port}")
        check(any(item["port"] == sim_port for item in scan.get("found", [])),
              "LAN scan finds the camera app automatically")

        # ----------------------------------------------------- node source
        node = subprocess.Popen(
            [sys.executable, "tools/fake-node.py", "--hub", base, "--token", TOKEN,
             "--id", "cam-smoke", "--name", "Smoke Phone", "--fps", "8",
             "--duration", "40", "--motion-every", "5", "--quiet"],
            cwd=str(ROOT), stdout=subprocess.DEVNULL, stderr=subprocess.DEVNULL,
        )
        processes.append(node)
        node_cam = wait_until(lambda: (lambda s: next(
            (c for c in s["cams"] if c["id"] == "cam-smoke" and c["frames"] >= 10), None
        ))(get_json(base, "/api/state")[1]), 20)
        check(bool(node_cam), "node camera registers and streams")
        check(bool(node_cam and node_cam["online"]), "node camera is online")

        status, frame = request(base, "/api/cams/cam-smoke/latest.jpg")
        check(jpeg_ok(frame), "node latest.jpg is valid JPEG")

        # --------------------------------------------------- MJPEG output
        stream_req = urllib.request.Request(
            base + "/api/cams/cam-smoke/stream.mjpg",
            headers={"X-OSB-Token": TOKEN},
        )
        with urllib.request.urlopen(stream_req, timeout=10) as response:
            chunk = response.read(65536)
        check(b"--frame" in chunk and b"\xff\xd8\xff" in chunk, "MJPEG endpoint streams frames",
              str(len(chunk)))

        # -------------------------------------------------- motion events
        motion = wait_until(lambda: (lambda s: next(
            (c for c in s["cams"] if c["id"] == "cam-smoke" and c["motion_count"] > 0), None
        ))(get_json(base, "/api/state")[1]), 20)
        check(bool(motion), "motion event registered from node")
        status, state = get_json(base, "/api/state")
        event = next((e for e in state["events"] if e["cam"] == "cam-smoke"), None)
        check(bool(event), "motion event listed")
        if event:
            status, thumb = request(base, f"/media/events/{event['thumb']}.jpg")
            check(status == 200 and jpeg_ok(thumb), "motion thumbnail served")

        # ------------------------------------------------------ recording
        get_json(base, f"/api/cams/cam-smoke", method="POST", body={"record": True})
        def recording_files():
            folder = data_dir / "recordings"
            return [p for p in folder.rglob("*.mjpg") if p.stat().st_size > 1000]
        check(bool(wait_until(recording_files, 12)), "recording writes .mjpg files")
        get_json(base, f"/api/cams/cam-smoke", method="POST", body={"record": False})

        status, recs = get_json(base, "/api/recordings")
        check(bool(recs["clips"]), "recordings listed by API")
        if recs["clips"]:
            status, body = request(base, recs["clips"][0]["url"])
            check(status == 200 and body[:2] == b"\xff\xd8", "recording downloads as MJPEG")
        try:
            request(base, "/media/recordings/..%2F..%2F..%2Fetc%2Fpasswd")
            traversal_code = 200
        except urllib.error.HTTPError as exc:
            traversal_code = exc.code
        check(traversal_code in (400, 404), "recording path traversal blocked", str(traversal_code))

        # --------------------------------------------------------- webhook
        get_json(base, "/api/config", method="POST", body={
            "notify": {"webhook": f"http://127.0.0.1:{hook_port}/hook", "ntfy_topic": ""},
            "motion": {"cooldown_s": 2, "min_score": 0.02},
        })
        check(bool(wait_until(lambda: WebhookCapture.events, 25)), "motion webhook delivered")
        if WebhookCapture.events:
            payload = json.loads(WebhookCapture.events[-1])
            check(payload.get("event") == "motion" and payload.get("name"), "webhook payload is correct")

        # -------------------------------------------------------- settings
        get_json(base, "/api/config", method="POST", body={
            "name": "Renamed Hub",
            "recording": {"retention_days": 3},
            "motion": {"enabled": True, "cooldown_s": 5},
        })
        status, state = get_json(base, "/api/state")
        check(state["hub"]["name"] == "Renamed Hub", "settings: hub rename persisted")
        check(state["hub"]["config"]["recording"]["retention_days"] == 3, "settings: retention saved")

        # ---------------------------------------------------- camera edits
        get_json(base, f"/api/cams/cam-smoke", method="POST",
                 body={"name": "Renamed Phone", "fps": 6, "quality": 0.5, "width": 480})
        status, cam = get_json(base, "/api/cams/cam-smoke")
        check(cam["name"] == "Renamed Phone", "camera rename works")
        check(cam["fps_target"] == 6 and cam["quality"] == 0.5, "camera stream settings update")

        status, snap = get_json(base, "/api/cams/cam-smoke/snapshot", method="POST", body={})
        check(bool(snap.get("file")), "snapshot saved to disk")
        check(bool(list((data_dir / "snapshots").glob("*.jpg"))), "snapshot file exists")

        # --------------------------------------------------------- delete
        status, _ = request(base, f"/api/cams/{pull_id}", method="DELETE")
        status, state = get_json(base, "/api/state")
        check(all(c["id"] != pull_id for c in state["cams"]), "camera deleted")

        # ------------------------------------------------------ discovery
        hubs = listen(timeout=4.0)
        check(any(h.get("port") == hub_port and h.get("app") == "osbcam" for h in hubs),
              "UDP beacon discovered on the LAN", json.dumps(hubs[:2]))

        # -------------------------------------------------------- cleanup
        from osbcam.store import Store

        store = Store(tmp / "unit-store")
        old = store.recordings_dir / "old" / "x.mjpg"
        old.parent.mkdir(parents=True, exist_ok=True)
        old.write_bytes(b"x" * 2048)
        os.utime(old, (time.time() - 30 * 86400,) * 2)
        removed = store.cleanup(1)
        check(not old.exists() and removed["recordings"] == 1, "retention cleanup removes old recordings")

        if PIL_AVAILABLE:
            detector = MotionDetector(min_score=0.01)
            import subprocess as sp

            frame_dir = tmp / "frames"
            frame_dir.mkdir()
            sp.run([
                "ffmpeg", "-hide_banner", "-loglevel", "error",
                "-f", "lavfi", "-i", "testsrc2=size=320x180:rate=2",
                "-frames:v", "2", str(frame_dir / "f%02d.jpg"),
            ], check=False)
            frames = sorted(frame_dir.glob("*.jpg"))
            if len(frames) == 2:
                a, b = frames[0].read_bytes(), frames[1].read_bytes()
                detector.feed(a, 100.0)
                score = detector.feed(b, 101.0)
                check(score is not None and score > 0.01,
                      f"hub-side motion detector scores change ({score})")
            else:
                print("  SKIP  hub-side motion detector (no ffmpeg frames)")
        else:
            print("  SKIP  hub-side motion detector (Pillow not installed)")

    finally:
        for process in reversed(processes):
            try:
                process.terminate()
            except Exception:  # noqa: BLE001
                pass
        for process in processes:
            try:
                process.wait(timeout=5)
            except Exception:  # noqa: BLE001
                try:
                    process.kill()
                except Exception:  # noqa: BLE001
                    pass
        hook.shutdown()
        if args.keep:
            print(f"kept: {tmp}")
        else:
            shutil.rmtree(tmp, ignore_errors=True)

    print("")
    if failures:
        print(f"FAILED ({len(failures)}): " + "; ".join(failures))
        return 1
    print("ALL HUB CHECKS PASSED")
    return 0


if __name__ == "__main__":
    sys.exit(main())
