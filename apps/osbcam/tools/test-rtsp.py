#!/usr/bin/env python3
"""Try the common RTSP/HTTP URLs of a camera and report which one works.

    python3 tools/test-rtsp.py --ip 192.168.0.11 --user admin --password "clave"
    python3 tools/test-rtsp.py --ip 192.168.0.11 --user admin --password "clave" --http
    python3 tools/test-rtsp.py --ip 192.168.0.11 --user admin --password "clave" --json

Uses ffprobe (from ffmpeg).  Credentials are only used locally; nothing is
stored.  Useful for 360Eye / V380 / generic ONVIF cameras whose path is unknown.
"""

from __future__ import annotations

import argparse
import json
import shutil
import subprocess
import sys
import urllib.parse

DEFAULT_RTSP_PATHS = [
    "/LowResolutionVideo",
    "/live_mpeg4.sdp",
    "/live/ch00_0",
    "/cam/realmonitor?channel=1&subtype=1",
    "/cam/realmonitor?channel=0&subtype=1",
    "/cam/realmonitor?channel=1&subtype=0",
    "/cam/realmonitor",
    "/onvif1",
    "/11",
    "/stream1",
    "/h264Preview_01_main",
    "/axis-media/media.amp",
    "/Streaming/Channels/101",
]
DEFAULT_HTTP_PATHS = [
    "/tmpfs/auto.jpg",
    "/snapshot.jpg",
    "/shot.jpg",
    "/onvif-http/snapshot",
]


def credentials(user: str, password: str) -> str:
    if not user:
        return ""
    return urllib.parse.quote(user, safe="") + ":" + urllib.parse.quote(password, safe="") + "@"


def rtsp_probe(ip: str, port: int, path: str, user: str, password: str, timeout: float) -> dict:
    url = f"rtsp://{credentials(user, password)}{ip}:{port}{path}"
    if not shutil.which("ffprobe"):
        return {"url": url, "ok": False, "error": "ffprobe not installed"}
    cmd = [
        "ffprobe", "-v", "error",
        "-rtsp_transport", "tcp",
        "-timeout", str(int(max(1.0, timeout) * 1_000_000)),
        "-analyzeduration", "2000000",
        "-probesize", "1000000",
        "-show_entries", "stream=codec_name,width,height",
        "-of", "json",
        url,
    ]
    try:
        proc = subprocess.run(cmd, capture_output=True, text=True, timeout=timeout + 4)
    except subprocess.TimeoutExpired:
        return {"url": url, "ok": False, "error": "timeout"}
    detail = ""
    if proc.returncode == 0:
        try:
            payload = json.loads(proc.stdout or "{}")
        except ValueError:
            payload = {}
        streams = payload.get("streams") or []
        if streams:
            return {"url": url, "ok": True, "streams": streams, "path": path}
        detail = "no streams"
    else:
        detail = (proc.stderr or "").strip().splitlines()[-1] if proc.stderr else f"exit {proc.returncode}"
    return {"url": url, "ok": False, "error": detail[:160], "path": path}


def http_probe(ip: str, port: int, path: str, user: str, password: str, timeout: float) -> dict:
    import urllib.request

    url = f"http://{credentials(user, password)}{ip}:{port}{path}"
    try:
        request = urllib.request.Request(url, headers={"User-Agent": "osbcam-test/1.0"})
        with urllib.request.urlopen(request, timeout=timeout) as response:
            data = response.read(4096)
            if data[:2] == b"\xff\xd8":
                return {"url": url, "ok": True, "type": "jpeg", "bytes": len(data)}
            return {"url": url, "ok": False, "error": "not a JPEG", "path": path}
    except Exception as exc:  # noqa: BLE001
        return {"url": url, "ok": False, "error": str(exc)[:120], "path": path}


def main(argv=None) -> int:
    parser = argparse.ArgumentParser(description="Find the working RTSP/HTTP URL of an IP camera")
    parser.add_argument("--ip", required=True)
    parser.add_argument("--port", type=int, default=554)
    parser.add_argument("--user", default="admin")
    parser.add_argument("--password", default="")
    parser.add_argument("--paths", help="comma-separated RTSP paths to try")
    parser.add_argument("--http", action="store_true", help="also try HTTP snapshot URLs")
    parser.add_argument("--timeout", type=float, default=8.0)
    parser.add_argument("--json", action="store_true")
    args = parser.parse_args(argv)

    if not shutil.which("ffprobe"):
        print("ffprobe not found. Install ffmpeg (brew install ffmpeg / apt install ffmpeg).", file=sys.stderr)
        return 2

    paths = [p.strip() for p in (args.paths.split(",") if args.paths else DEFAULT_RTSP_PATHS) if p.strip()]
    print(f"trying {len(paths)} RTSP paths on {args.ip}:{args.port} as {args.user or '(no user)'} …",
          file=sys.stderr)

    results = []
    for path in paths:
        result = rtsp_probe(args.ip, args.port, path, args.user, args.password, args.timeout)
        results.append(result)
        if result["ok"]:
            print(f"  OK   {result['url']}")
            for stream in result["streams"]:
                print(f"       {stream.get('codec_name', '?')} {stream.get('width', '?')}x{stream.get('height', '?')}")
            break
        print(f"  fail {path}  ({result.get('error', '')[:70]})")

    http_results = []
    if args.http:
        for path in DEFAULT_HTTP_PATHS:
            result = http_probe(args.ip, 80, path, args.user, args.password, args.timeout)
            http_results.append(result)
            if result["ok"]:
                print(f"  OK   {result['url']} (JPEG snapshot)")
                break

    if args.json:
        print(json.dumps({"rtsp": results, "http": http_results}, indent=2))
    else:
        winners = [r for r in results if r["ok"]] + [r for r in http_results if r["ok"]]
        if winners:
            print("\nUse this URL in OSB Cam → Add camera:")
            print(winners[0]["url"])
            return 0
        print("\nNo working URL found.")
        print("Check: camera reachable (ping/ARP), ONVIF/RTSP enabled in the app,")
        print("username/password, and that the router is not isolating clients.")
        return 1
    return 0


if __name__ == "__main__":
    sys.exit(main())
