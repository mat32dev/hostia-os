#!/usr/bin/env python3
"""Simulate a broken-screen phone node (WebSocket client) for testing.

Useful to prove the hub works before touching real hardware:

    python3 tools/fake-node.py --hub http://192.168.0.12:8099 --name "Test Phone"

It speaks the same protocol as osbcam/web/node.js: JSON control messages plus
binary JPEG frames.
"""

from __future__ import annotations

import argparse
import json
import queue
import sys
import time
from pathlib import Path
from urllib.parse import urlencode, urlsplit

ROOT = Path(__file__).resolve().parents[1]
sys.path.insert(0, str(ROOT))

from tools.framefeed import TestPattern  # noqa: E402
from tools.wsclient import WSClient  # noqa: E402


def parse_args(argv=None):
    parser = argparse.ArgumentParser(description="Simulated OSB Cam phone node")
    parser.add_argument("--hub", required=True, help="hub URL, e.g. http://192.168.0.12:8099")
    parser.add_argument("--token", default="", help="hub access token")
    parser.add_argument("--name", default="Sim Phone", help="camera name")
    parser.add_argument("--id", default="cam-simphone", help="stable camera id")
    parser.add_argument("--fps", type=float, default=8.0, help="frames per second (default 8)")
    parser.add_argument("--duration", type=float, default=0.0, help="seconds to run (0 = forever)")
    parser.add_argument("--motion-every", type=float, default=0.0,
                        help="send a synthetic motion event every N seconds (0 = off)")
    parser.add_argument("--width", type=int, default=640)
    parser.add_argument("--height", type=int, default=360)
    parser.add_argument("--quiet", action="store_true")
    return parser.parse_args(argv)


def main(argv=None) -> int:
    args = parse_args(argv)
    parts = urlsplit(args.hub)
    if parts.scheme not in ("http", "https"):
        print("--hub must be an http(s) URL", file=sys.stderr)
        return 2
    ws_scheme = "wss" if parts.scheme == "https" else "ws"
    params = {"id": args.id, "name": args.name, "width": args.width, "height": args.height}
    if args.token:
        params["token"] = args.token
    url = f"{ws_scheme}://{parts.netloc}/ws/node?{urlencode(params)}"

    client = WSClient(url)
    try:
        client.connect()
    except (OSError, ConnectionError) as exc:
        print(f"cannot connect to hub: {exc}", file=sys.stderr)
        return 1
    client.start_reader()

    feeder = TestPattern(fps=args.fps, size=f"{args.width}x{args.height}")
    feeder.start()

    print(f"[fake-node] {args.name} -> {args.hub}", flush=True)
    started = time.time()
    sent = 0
    stat_mark = time.time()
    next_motion = time.time() + 3.0
    interval = 1.0 / max(1.0, args.fps)

    try:
        while not client.closed:
            elapsed = time.time() - started
            if args.duration and elapsed > args.duration:
                break
            frame = feeder.latest()
            if frame is not None:
                try:
                    client.send_jpeg(frame)
                    sent += 1
                except (ConnectionError, OSError):
                    break
            if time.time() - stat_mark >= 1.0:
                try:
                    client.send_json({
                        "type": "stat",
                        "fps": args.fps,
                        "dropped": 0,
                        "width": args.width,
                        "height": args.height,
                        "facing": "environment",
                        "battery": 0.87,
                        "charging": True,
                    })
                except (ConnectionError, OSError):
                    break
                stat_mark = time.time()
            if args.motion_every and time.time() >= next_motion:
                try:
                    client.send_json({"type": "motion", "score": 0.19})
                    next_motion = time.time() + args.motion_every
                    if not args.quiet:
                        print("[fake-node] motion event sent", flush=True)
                except (ConnectionError, OSError):
                    break
            while True:
                try:
                    opcode, payload = client.inbox.get_nowait()
                except queue.Empty:
                    break
                if opcode == 0x1:
                    try:
                        message = json.loads(payload.decode("utf-8"))
                    except ValueError:
                        continue
                    if not args.quiet:
                        print(f"[fake-node] <- {message.get('type')}", flush=True)
                    if message.get("type") == "stop":
                        print("[fake-node] hub asked to stop", flush=True)
                        client.close()
                        break
            time.sleep(interval)
    finally:
        feeder.stop()
        client.close()
        if not args.quiet:
            print(f"[fake-node] sent {sent} frames in {time.time() - started:.1f}s", flush=True)
    return 0


if __name__ == "__main__":
    sys.exit(main())
