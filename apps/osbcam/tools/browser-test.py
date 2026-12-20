#!/usr/bin/env python3
"""End-to-end browser test.

Starts a hub, drives a real Chrome with a fake camera through the node page,
then screenshots the dashboard and the node HUD using the DevTools protocol.

    python3 tools/browser-test.py

Artifacts land in ``artifacts/``.  This is the same path a phone browser takes:
getUserMedia -> canvas -> JPEG -> WebSocket -> hub -> dashboard.
"""

from __future__ import annotations

import argparse
import base64
import json
import shutil
import socket
import subprocess
import sys
import tempfile
import time
import urllib.error
import urllib.parse
import urllib.request
from pathlib import Path

ROOT = Path(__file__).resolve().parents[1]
sys.path.insert(0, str(ROOT))

from tools.wsclient import WSClient  # noqa: E402

CHROME = "/Applications/Google Chrome.app/Contents/MacOS/Google Chrome"
CHROME_FALLBACKS = [
    "/Applications/Chromium.app/Contents/MacOS/Chromium",
    "/Applications/Microsoft Edge.app/Contents/MacOS/Microsoft Edge",
    "/usr/bin/google-chrome",
    "/usr/bin/chromium",
]


def find_chrome() -> str | None:
    for path in [CHROME, *CHROME_FALLBACKS]:
        if Path(path).exists():
            return path
    return None


def free_port(start: int = 18150) -> int:
    for port in range(start, start + 60):
        with socket.socket(socket.AF_INET, socket.SOCK_STREAM) as sock:
            try:
                sock.bind(("127.0.0.1", port))
                return port
            except OSError:
                continue
    raise RuntimeError("no free TCP port found")


def wait_http(url: str, timeout: float = 20.0) -> bytes:
    deadline = time.time() + timeout
    last = None
    while time.time() < deadline:
        try:
            with urllib.request.urlopen(url, timeout=1.5) as response:
                return response.read()
        except Exception as exc:  # noqa: BLE001 - poll until ready
            last = exc
            time.sleep(0.2)
    raise RuntimeError(f"timeout waiting for {url}: {last}")


def api(base: str, token: str, path: str) -> dict:
    request = urllib.request.Request(base + path, headers={"X-OSB-Token": token})
    with urllib.request.urlopen(request, timeout=10) as response:
        return json.loads(response.read())


def jpeg_size(data: bytes) -> tuple[int, int] | None:
    if not data.startswith(b"\xff\xd8"):
        return None
    index = 2
    while index < len(data) - 9:
        if data[index] != 0xFF:
            index += 1
            continue
        marker = data[index + 1]
        if marker in (0xC0, 0xC1, 0xC2, 0xC3):
            height = (data[index + 5] << 8) | data[index + 6]
            width = (data[index + 7] << 8) | data[index + 8]
            return width, height
        if marker in (0xD8, 0xD9) or 0xD0 <= marker <= 0xD7:
            index += 2
            continue
        length = (data[index + 2] << 8) | data[index + 3]
        index += 2 + length
    return None


def launch_chrome(profile: Path, url: str, debug_port: int,
                  size: tuple[int, int], fake_camera: bool) -> subprocess.Popen:
    chrome = find_chrome()
    if not chrome:
        raise RuntimeError("Chrome/Chromium not found")
    args = [
        chrome,
        "--headless=new",
        "--no-sandbox",
        "--disable-gpu",
        "--disable-breakpad",
        "--disable-crash-reporter",
        "--no-first-run",
        "--no-default-browser-check",
        "--hide-scrollbars",
        f"--user-data-dir={profile}",
        f"--remote-debugging-port={debug_port}",
        f"--window-size={size[0]},{size[1]}",
    ]
    if fake_camera:
        args += [
            "--use-fake-device-for-media-stream",
            "--use-fake-ui-for-media-stream",
            "--autoplay-policy=no-user-gesture-required",
        ]
    args.append(url)
    return subprocess.Popen(args, stdout=subprocess.DEVNULL, stderr=subprocess.DEVNULL)


def cdp_page(port: int) -> dict:
    data = json.loads(wait_http(f"http://127.0.0.1:{port}/json", timeout=20))
    for target in data:
        if target.get("type") == "page" and target.get("webSocketDebuggerUrl"):
            return target
    raise RuntimeError("no CDP page target")


def screenshot(port: int, destination: Path) -> int:
    target = cdp_page(port)
    client = WSClient(target["webSocketDebuggerUrl"], timeout=15)
    client.connect()
    client.start_reader()
    client.send_json({"id": 1, "method": "Page.enable"})
    client.send_json({
        "id": 2,
        "method": "Page.captureScreenshot",
        "params": {"format": "png", "captureBeyondViewport": False},
    })
    deadline = time.time() + 20
    try:
        while time.time() < deadline:
            item = client.wait_for(lambda opcode, payload: opcode == 1, timeout=5)
            if not item:
                continue
            try:
                message = json.loads(item[1])
            except ValueError:
                continue
            if message.get("id") != 2:
                continue
            data = base64.b64decode(message["result"]["data"])
            destination.parent.mkdir(parents=True, exist_ok=True)
            destination.write_bytes(data)
            return len(data)
    finally:
        client.close()
    raise RuntimeError("CDP screenshot timed out")


def main(argv=None) -> int:
    parser = argparse.ArgumentParser(description="OSB Cam browser end-to-end test")
    parser.add_argument("--port", type=int, default=0, help="hub port (default: pick a free one)")
    parser.add_argument("--token", default="browsertest")
    parser.add_argument("--artifacts", default="artifacts")
    parser.add_argument("--keep", action="store_true", help="keep temp data and processes")
    parser.add_argument("--node-timeout", type=float, default=40.0)
    args = parser.parse_args(argv)

    if not find_chrome():
        print("SKIP: Chrome not found", file=sys.stderr)
        return 2

    port = args.port or free_port()
    debug_node = free_port(port + 100)
    debug_dash = free_port(debug_node + 100)
    base = f"http://127.0.0.1:{port}"
    artifacts = (ROOT / args.artifacts).resolve()
    artifacts.mkdir(parents=True, exist_ok=True)
    tmp = Path(tempfile.mkdtemp(prefix="osbcam-browser-test-"))
    data_dir = tmp / "data"
    processes: list[subprocess.Popen] = []
    failures: list[str] = []

    def check(condition: bool, label: str) -> None:
        print(("  PASS  " if condition else "  FAIL  ") + label)
        if not condition:
            failures.append(label)

    try:
        hub = subprocess.Popen(
            [sys.executable, "-m", "osbcam.hub", "--port", str(port),
             "--data", str(data_dir), "--name", "Browser Test Hub", "--token", args.token],
            cwd=str(ROOT),
            stdout=subprocess.DEVNULL,
            stderr=subprocess.DEVNULL,
        )
        processes.append(hub)
        wait_http(base + "/health")
        print(f"hub up on {base}")

        node_url = (
            base + "/node?" + urllib.parse.urlencode({
                "token": args.token,
                "name": "Chrome Phone",
                "fps": "8",
                "w": "640",
                "id": "cam-browser",
            })
        )
        print("launching Chrome node (fake camera)…")
        processes.append(launch_chrome(tmp / "profile-node", node_url, debug_node, (900, 620), True))

        deadline = time.time() + args.node_timeout
        cam = None
        while time.time() < deadline:
            try:
                state = api(base, args.token, "/api/state")
            except Exception:  # noqa: BLE001
                time.sleep(0.4)
                continue
            node_cams = [c for c in state["cams"] if c["kind"] == "node"]
            if node_cams and node_cams[0]["frames"] >= 20:
                cam = node_cams[0]
                break
            time.sleep(0.4)
        if cam is None:
            check(False, "node streamed 20+ frames")
            return 1
        check(True, f"node streamed frames ({cam['frames']} received, {cam['fps']} fps)")
        check(cam["online"], "node camera is online")
        check(cam["width"] == 640 and cam["height"] == 360,
              f"node reports 640x360 (got {cam['width']}x{cam['height']})")

        # Latest frame must be a valid JPEG of the expected size.
        request = urllib.request.Request(
            base + f"/api/cams/{cam['id']}/latest.jpg?token={args.token}"
        )
        with urllib.request.urlopen(request, timeout=10) as response:
            frame = response.read()
        size = jpeg_size(frame)
        check(bool(size), "latest.jpg is a valid JPEG")
        check(size == (640, 360), f"JPEG is 640x360 (got {size})")

        # Two frames in a row must differ: the feed is live, not a frozen image.
        time.sleep(0.8)
        with urllib.request.urlopen(request, timeout=10) as response:
            frame2 = response.read()
        check(frame != frame2, "frames change over time (live video)")

        # The node page's in-browser motion detector should have reported motion
        # for Chrome's animated fake camera.
        deadline = time.time() + 20
        motion_ok = False
        while time.time() < deadline:
            state = api(base, args.token, "/api/state")
            cam_now = next((c for c in state["cams"] if c["id"] == cam["id"]), None)
            if cam_now and cam_now["motion_count"] > 0:
                motion_ok = True
                break
            time.sleep(0.5)
        check(motion_ok, "browser motion detector reported an event")

        # MJPEG endpoint is what the dashboard tiles consume.
        stream_req = urllib.request.Request(
            base + f"/api/cams/{cam['id']}/stream.mjpg?token={args.token}"
        )
        with urllib.request.urlopen(stream_req, timeout=10) as response:
            chunk = response.read(65536)
        check(b"--frame" in chunk and b"\xff\xd8\xff" in chunk, "MJPEG stream serves frames")

        # Hub restart must be survivable: the phone page reconnects on its own.
        print("restarting hub to test node reconnection…")
        hub.terminate()
        try:
            hub.wait(timeout=8)
        except Exception:  # noqa: BLE001
            hub.kill()
        time.sleep(1.0)
        hub2 = subprocess.Popen(
            [sys.executable, "-m", "osbcam.hub", "--port", str(port),
             "--data", str(data_dir), "--name", "Browser Test Hub", "--token", args.token],
            cwd=str(ROOT),
            stdout=subprocess.DEVNULL,
            stderr=subprocess.DEVNULL,
        )
        processes.append(hub2)
        wait_http(base + "/health", timeout=20)
        deadline = time.time() + 60
        reconnected = None
        while time.time() < deadline:
            try:
                state = api(base, args.token, "/api/state")
            except Exception:  # noqa: BLE001
                time.sleep(0.5)
                continue
            cam_now = next((c for c in state["cams"] if c["id"] == cam["id"]), None)
            if cam_now and cam_now["online"] and cam_now["frames"] >= 10:
                reconnected = cam_now
                break
            time.sleep(0.5)
        check(reconnected is not None,
              "node reconnects automatically after a hub restart")

        # Node HUD screenshot.
        size_px = screenshot(debug_node, artifacts / "node.png")
        check(size_px > 2000, f"node screenshot captured ({size_px} bytes)")

        # Dashboard screenshot with its own Chrome instance.
        dash_url = base + "/?token=" + args.token
        print("launching Chrome dashboard…")
        processes.append(launch_chrome(tmp / "profile-dash", dash_url, debug_dash, (1440, 950), False))
        deadline = time.time() + 20
        screenshot_done = False
        while time.time() < deadline:
            try:
                size_px = screenshot(debug_dash, artifacts / "dashboard.png")
                if size_px > 2000:
                    screenshot_done = True
                    break
            except Exception:  # noqa: BLE001 - page may still be loading
                pass
            time.sleep(1.0)
        check(screenshot_done, "dashboard screenshot captured")

        state = api(base, args.token, "/api/state")
        check(state["hub"]["name"] == "Browser Test Hub", "hub name is correct")
        check(state["hub"]["auth"] is True, "token auth is enabled")

        print("")
        if failures:
            print(f"FAILED ({len(failures)}): " + "; ".join(failures))
            return 1
        print("ALL BROWSER CHECKS PASSED")
        print(f"artifacts: {artifacts}")
        return 0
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
        if args.keep:
            print(f"kept temp dir: {tmp}")
        else:
            shutil.rmtree(tmp, ignore_errors=True)


if __name__ == "__main__":
    sys.exit(main())
