#!/usr/bin/env python3
"""Simulated "IP Webcam" phone: an MJPEG + snapshot HTTP server.

Lets you test the hub's pull mode (and the LAN scanner) without a phone:

    python3 tools/sim-phone.py --port 8080

Then add http://127.0.0.1:8080/video in the dashboard.
"""

from __future__ import annotations

import argparse
import json
import sys
import threading
from http.server import BaseHTTPRequestHandler, ThreadingHTTPServer
from pathlib import Path

ROOT = Path(__file__).resolve().parents[1]
sys.path.insert(0, str(ROOT))

from osbcam.mjpeg import FrameBus  # noqa: E402
from tools.framefeed import TestPattern  # noqa: E402

BUS = FrameBus()
PATTERN: TestPattern | None = None
QUIET = True


class Handler(BaseHTTPRequestHandler):
    server_version = "SimPhone/1.0"
    protocol_version = "HTTP/1.1"

    def log_message(self, fmt, *args):  # noqa: N802
        if not QUIET:
            sys.stderr.write("[sim-phone] " + fmt % args + "\n")

    def do_GET(self):  # noqa: N802
        path = self.path.split("?")[0]
        if path == "/video":
            return self._video()
        if path in ("/shot.jpg", "/photo.jpg"):
            return self._shot()
        if path == "/health":
            return self._json({"ok": True, "app": "sim-phone", "frames": BUS.seq})
        if path in ("/", "/index.html"):
            body = (
                "<!doctype html><meta charset='utf-8'><title>Sim Phone</title>"
                "<body style='background:#111;color:#eee;font-family:system-ui;text-align:center'>"
                "<h1>Simulated phone camera</h1>"
                "<img src='/shot.jpg' style='max-width:90vw;border-radius:12px'>"
                "<p>MJPEG: <code>/video</code> · snapshot: <code>/shot.jpg</code></p>"
                "</body>"
            ).encode()
            return self._send(body, "text/html; charset=utf-8")
        return self._send(b'{"error":"not found"}', "application/json", 404)

    def _json(self, obj):
        self._send(json.dumps(obj).encode(), "application/json")

    def _send(self, body: bytes, ctype: str, status: int = 200):
        self.send_response(status)
        self.send_header("Content-Type", ctype)
        self.send_header("Content-Length", str(len(body)))
        self.send_header("Cache-Control", "no-store")
        self.end_headers()
        try:
            self.wfile.write(body)
        except (BrokenPipeError, ConnectionResetError):
            pass

    def _shot(self):
        _, frame = BUS.latest()
        if not frame:
            return self._json({"error": "no frame yet"})
        self._send(frame, "image/jpeg")

    def _video(self):
        self.send_response(200)
        self.send_header("Content-Type", "multipart/x-mixed-replace; boundary=simframe")
        self.send_header("Cache-Control", "no-store")
        self.send_header("Connection", "close")
        self.end_headers()
        self.close_connection = True
        subscription = BUS.subscribe()
        try:
            while True:
                try:
                    _, frame = subscription.get(timeout=5)
                except Exception:
                    break
                part = (
                    b"--simframe\r\nContent-Type: image/jpeg\r\nContent-Length: "
                    + str(len(frame)).encode()
                    + b"\r\n\r\n"
                    + frame
                    + b"\r\n"
                )
                self.wfile.write(part)
                self.wfile.flush()
        except (BrokenPipeError, ConnectionResetError, OSError):
            pass
        finally:
            BUS.unsubscribe(subscription)
            self.close_connection = True


def main(argv=None) -> int:
    global PATTERN, QUIET
    parser = argparse.ArgumentParser(description="Simulated IP Webcam server")
    parser.add_argument("--port", type=int, default=8080)
    parser.add_argument("--host", default="0.0.0.0")
    parser.add_argument("--fps", type=float, default=10.0)
    parser.add_argument("--size", default="640x360")
    parser.add_argument("--verbose", action="store_true")
    args = parser.parse_args(argv)
    QUIET = not args.verbose

    PATTERN = TestPattern(fps=args.fps, size=args.size)
    PATTERN.start()
    threading.Thread(target=_pump, daemon=True).start()

    httpd = ThreadingHTTPServer((args.host, args.port), Handler)
    httpd.daemon_threads = True
    print(f"[sim-phone] simulated IP Webcam on http://127.0.0.1:{args.port}/video", flush=True)
    try:
        httpd.serve_forever(poll_interval=0.5)
    except KeyboardInterrupt:
        pass
    finally:
        PATTERN.stop()
        httpd.server_close()
    return 0


def _pump():
    assert PATTERN is not None
    while True:
        frame = PATTERN.next_frame(timeout=2.0)
        if frame:
            BUS.publish(frame)
        if not PATTERN.is_alive():
            return


if __name__ == "__main__":
    sys.exit(main())
