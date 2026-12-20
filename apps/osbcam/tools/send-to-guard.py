#!/usr/bin/env python3
"""Send an OSB Cam recording to HosT.ia Guard for AI analysis.

OSB Cam turns an old / broken-screen phone into a camera and records clips on
your own computer. HosT.ia Guard analyses video for cash handling at the till.
This bridge uploads a recording to the Guard API, waits for the analysis and
prints the result (alerts included).

Examples
--------
    # newest recording of the "barra" camera
    python3 tools/send-to-guard.py --latest data/recordings/barra \
        --camera barra --guard https://gethostia.com/api/guard

    # a concrete file
    python3 tools/send-to-guard.py data/recordings/barra/20261208-18.mjpg \
        --camera barra --guard http://127.0.0.1:8002/v1

Only the Python standard library is required.
"""
from __future__ import annotations

import argparse
import json
import mimetypes
import os
import sys
import time
import urllib.error
import urllib.parse
import urllib.request
import uuid
from datetime import datetime, timezone

VIDEO_EXTS = {".mp4", ".mov", ".avi", ".mkv", ".webm", ".mpg", ".mpeg", ".mjpg", ".mjpeg"}
MJPEG_EXTS = {".mjpg", ".mjpeg"}


def log(msg: str) -> None:
    print(msg, flush=True)


def build_multipart(fields: dict[str, str], file_field: str, filename: str,
                    payload: bytes, content_type: str):
    boundary = "----osbcam" + uuid.uuid4().hex
    chunks: list[bytes] = []
    for name, value in fields.items():
        chunks.append(
            (f"--{boundary}\r\n"
             f'Content-Disposition: form-data; name="{name}"\r\n\r\n'
             f"{value}\r\n").encode("utf-8")
        )
    chunks.append(
        (f"--{boundary}\r\n"
         f'Content-Disposition: form-data; name="{file_field}"; filename="{filename}"\r\n'
         f"Content-Type: {content_type}\r\n\r\n").encode("utf-8")
    )
    chunks.append(payload)
    chunks.append(f"\r\n--{boundary}--\r\n".encode("utf-8"))
    return b"".join(chunks), f"multipart/form-data; boundary={boundary}"


def request_json(method: str, url: str, body: bytes | None = None,
                 headers: dict[str, str] | None = None, timeout: int = 300) -> dict:
    req_headers = {
        "User-Agent": "OSB-Cam/1.0 (HosT.ia OS; +https://gethostia.com/osbcam)",
        "Accept": "application/json",
    }
    req_headers.update(headers or {})
    req = urllib.request.Request(url, data=body, method=method, headers=req_headers)
    try:
        with urllib.request.urlopen(req, timeout=timeout) as resp:
            raw = resp.read()
            return json.loads(raw.decode("utf-8")) if raw else {}
    except urllib.error.HTTPError as exc:
        detail = exc.read().decode("utf-8", "replace")[:400]
        raise RuntimeError(f"{method} {url} -> HTTP {exc.code}: {detail}") from exc
    except urllib.error.URLError as exc:
        raise RuntimeError(f"{method} {url} -> {exc.reason}") from exc


def newest_recording(directory: str) -> str:
    candidates = []
    for root, _dirs, files in os.walk(directory):
        for name in files:
            if os.path.splitext(name)[1].lower() in VIDEO_EXTS:
                path = os.path.join(root, name)
                candidates.append((os.path.getmtime(path), path))
    if not candidates:
        raise SystemExit(f"No video recordings found in {directory}")
    candidates.sort()
    return candidates[-1][1]


def upload_video(base: str, path: str, tenant_id: int, camera_id: str,
                 timeout: int) -> dict:
    filename = os.path.basename(path)
    ext = os.path.splitext(filename)[1].lower()
    size = os.path.getsize(path)
    if size == 0:
        raise SystemExit(f"Empty file: {path}")
    if ext in MJPEG_EXTS:
        content_type = "application/octet-stream"  # Guard accepts raw MJPEG bytes
    else:
        content_type = mimetypes.guess_type(filename)[0] or "application/octet-stream"
    log(f"Uploading {filename} ({size / 1024 / 1024:.1f} MB) to {base} …")
    with open(path, "rb") as fh:
        payload = fh.read()
    fields = {
        "tenant_id": str(tenant_id),
        "camera_id": camera_id,
        "recorded_at": datetime.now(timezone.utc).strftime("%Y-%m-%dT%H:%M:%SZ"),
    }
    body, content_header = build_multipart(fields, "file", filename, payload, content_type)
    return request_json(
        "POST", f"{base}/videos/upload", body=body,
        headers={"Content-Type": content_header, "Content-Length": str(len(body))},
        timeout=timeout,
    )


def wait_for_analysis(base: str, video_id: str, timeout: int) -> dict:
    deadline = time.time() + timeout
    last = None
    while time.time() < deadline:
        status = request_json("GET", f"{base}/videos/{urllib.parse.quote(video_id)}/status", timeout=60)
        state = status.get("status", "?")
        if state != last:
            log(f"Status: {state}")
            last = state
        if state == "completed":
            return status
        if state == "failed":
            raise SystemExit(f"Guard analysis failed: {status.get('error') or 'unknown error'}")
        time.sleep(2)
    raise SystemExit(f"Timed out after {timeout}s waiting for Guard (video {video_id})")


def main(argv: list[str] | None = None) -> int:
    ap = argparse.ArgumentParser(description="Send an OSB Cam recording to HosT.ia Guard")
    ap.add_argument("file", nargs="?", help="video/recording file (.mjpg, .mp4, .mov, .webm…)")
    ap.add_argument("--latest", metavar="DIR", help="instead of FILE: upload the newest recording in DIR")
    ap.add_argument("--guard", default=os.environ.get("GUARD_API_URL", "https://gethostia.com/api/guard"),
                    help="Guard API base URL (default: https://gethostia.com/api/guard)")
    ap.add_argument("--camera", default="osbcam", help="camera id shown in Guard")
    ap.add_argument("--tenant", type=int, default=1, help="tenant id (default 1)")
    ap.add_argument("--timeout", type=int, default=300, help="max seconds to wait for analysis")
    args = ap.parse_args(argv)

    path = args.file or (newest_recording(args.latest) if args.latest else None)
    if not path:
        ap.error("indica un archivo o usa --latest DIR")
    if not os.path.isfile(path):
        raise SystemExit(f"No such file: {path}")
    base = args.guard.rstrip("/")

    try:
        up = upload_video(base, path, args.tenant, args.camera, timeout=300)
        video_id = up["id"]
        log(f"Video queued: {video_id} ({up.get('message', '')})")
        status = wait_for_analysis(base, video_id, args.timeout)
        results = request_json("GET", f"{base}/videos/{urllib.parse.quote(video_id)}/results", timeout=60)
        alerts_doc = request_json("GET", f"{base}/alerts?tenant_id={args.tenant}&limit=200", timeout=60)
    except RuntimeError as exc:
        raise SystemExit(str(exc))

    items = alerts_doc.get("items", []) if isinstance(alerts_doc, dict) else (alerts_doc or [])
    alerts = [a for a in items if a.get("video_id") == video_id]
    scenarios = {}
    for r in results:
        key = str(r.get("match_scenario") or "none")
        scenarios[key] = scenarios.get(key, 0) + 1

    log("")
    log("HosT.ia Guard — resultado")
    log(f"  Vídeo:        {video_id}")
    log(f"  Estado:       {status.get('status')}")
    log(f"  Eventos:      {len(results)}")
    log(f"  Escenarios:   {', '.join(f'{k}={v}' for k, v in scenarios.items()) or '—'}")
    log(f"  Confianza:    {(sum(float(r.get('confidence') or 0) for r in results) / len(results) * 100):.0f}%" if results else "  Confianza:    —")
    log(f"  Alertas:      {len(alerts)}")
    for a in alerts:
        log(f"   [{a.get('severity')}] {a.get('title')} — {a.get('description', '')[:120]}")
    return 0


if __name__ == "__main__":
    sys.exit(main())
