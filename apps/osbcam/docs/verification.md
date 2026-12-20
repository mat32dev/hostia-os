# Verification

Run on 2026-12-08 on macOS 26.3, Python 3.15.2, Chrome 158 (headless, fake
camera device). Both suites start real servers — there are no mocks.

## Hub end-to-end (`python3 tools/smoke-test.py`) — exit 0

Covers token auth (missing/wrong/correct), dashboard/node/static serving,
provisioning API, LAN camera probing and automatic scan, MJPEG pull ingest,
WebSocket node ingest, live MJPEG fan-out, motion events + thumbnails,
recording to `.mjpg`, recordings API + download + path-traversal guard, motion
webhook delivery, settings persistence, camera rename/stream settings,
snapshots, camera deletion, UDP beacon discovery and retention cleanup.

```
hub: http://127.0.0.1:18200
  PASS  hub started
  PASS  API rejects missing token
  PASS  API rejects wrong token
  PASS  API accepts correct token
  PASS  auth reported as enabled
  PASS  token is not exposed in /api/config
  PASS  dashboard HTML served
  PASS  node HTML served
  PASS  node.js served
  PASS  provision gives USB localhost URL
  PASS  provision gives tokenised Wi-Fi URL
  PASS  local camera probe finds MJPEG source
  PASS  URL classifier: rtsp
  PASS  URL classifier: snapshot
  PASS  camera can be added by URL
  PASS  pull camera receives frames
  PASS  pull camera latest.jpg is valid JPEG
  PASS  LAN scan finds the camera app automatically
  PASS  node camera registers and streams
  PASS  node camera is online
  PASS  node latest.jpg is valid JPEG
  PASS  MJPEG endpoint streams frames
  PASS  motion event registered from node
  PASS  motion event listed
  PASS  motion thumbnail served
  PASS  recording writes .mjpg files
  PASS  recordings listed by API
  PASS  recording downloads as MJPEG
  PASS  recording path traversal blocked
  PASS  motion webhook delivered
  PASS  webhook payload is correct
  PASS  settings: hub rename persisted
  PASS  settings: retention saved
  PASS  camera rename works
  PASS  camera stream settings update
  PASS  snapshot saved to disk
  PASS  snapshot file exists
  PASS  camera deleted
  PASS  UDP beacon discovered on the LAN
  PASS  retention cleanup removes old recordings
  SKIP  hub-side motion detector (Pillow not installed)

ALL HUB CHECKS PASSED
```

The hub-side (Pillow) motion detector was separately exercised with the bundled
Python 3.12 runtime: `PASS  hub-side motion detector scores change (0.1636)`.

## Browser end-to-end (`python3 tools/browser-test.py`) — exit 0

A real headless Chrome opens the phone node page with a fake camera, streams
through `getUserMedia → canvas → JPEG → WebSocket`, the hub saves/streams the
frames, the in-browser motion detector fires, and the node reconnects by itself
after the hub is killed and restarted. Screenshots are produced through the
DevTools protocol.

```
hub up on http://127.0.0.1:18150
launching Chrome node (fake camera)…
  PASS  node streamed frames (20 received, 9.7 fps)
  PASS  node camera is online
  PASS  node reports 640x360 (got 640x360)
  PASS  latest.jpg is a valid JPEG
  PASS  JPEG is 640x360 (got (640, 360))
  PASS  frames change over time (live video)
  PASS  browser motion detector reported an event
  PASS  MJPEG stream serves frames
restarting hub to test node reconnection…
  PASS  node reconnects automatically after a hub restart
  PASS  node screenshot captured (10250 bytes)
launching Chrome dashboard…
  PASS  dashboard screenshot captured
  PASS  hub name is correct
  PASS  token auth is enabled

ALL BROWSER CHECKS PASSED
artifacts: /Users/josepujante/OSB PHONE CLONE/artifacts
```

Artifacts: `docs/dashboard.png`, `docs/node-hud.png`.

## Manual checks

* `curl http://192.168.0.12:8099/health` → `{"ok": true, ...}` (LAN binding)
* `/api/scan?ports=18080` found the simulated IP Webcam on the LAN in 0.4 s
* `find-hub.py` received the UDP beacon from the running hub
* `provision-phone.sh --dry-run` prints the exact `adb reverse` + Chrome launch
  commands; with no phone attached it exits with a clear message

## Caveat

No physical Android phone was attached to this machine (adb sees no devices), so
the ADB provisioning itself could not be executed against hardware. The exact
browser capture path used by the node page *was* verified in real Chrome, and
both deployment paths (ADB node + camera-app pull) are implemented and
documented in the README.
