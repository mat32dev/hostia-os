# OSB Cam — turn broken-screen phones into networked smart cameras

> **Parte de [HosT.ia OS](../../README.md)** — app complementaria open source (MIT) de **HosT.ia Guard**. Convierte cualquier móvil viejo o con la pantalla rota en la cámara de tu negocio, sin nube ni cuentas. Guía en español: <https://gethostia.com/movil-viejo-como-camara/>

OSB Cam is a small, self-contained camera hub for your LAN. A phone with a
cracked, dead or unusable screen becomes a live camera; every phone on the same
Wi-Fi (or USB) shows up in one dashboard, with motion alerts, recording,
snapshots and a token-protected API.

No cloud, no account, no phone-side app to build. Python standard library only
for the hub.

![Dashboard with a live phone camera and motion events](docs/dashboard.png)

---

## How it works

```
        ┌──────────────────────────────┐
        │  Phone A — zero-install node │      Phone B — IP Webcam app
        │  Chrome: camera → JPEG frames│      (or DroidCam / any MJPEG URL)
        │  WebSocket + motion scores   │      plain HTTP MJPEG stream
        └──────────────┬───────────────┘      ┌──────────────────┐
                       │ ws://                │ http://          │
                       ▼                      ▼                  │
              ┌─────────────────────────────────────────────┐    │
              │              OSB Cam hub (Python)           │    │
              │  WebSocket ingest · MJPEG/RTSP/snapshot pull │◄───┘
              │  fan-out · motion · recording · LAN discovery│
              └──────────────┬──────────────────────────────┘
                             │ http://HUB:8099
                   ┌─────────┴──────────┐
                   │  Browser dashboard  │
                   │  live grid · events │
                   └────────────────────┘
```

* **Node mode** (nothing to install): the hub serves a page that captures the
  phone camera with `getUserMedia`, encodes JPEG frames on a canvas and streams
  them over WebSocket. Motion is detected on the phone itself (64×36 frame
  diff), so the hub stays cheap.
* **Pull mode**: any MJPEG/snapshot/RTSP source can be added — IP Webcam,
  DroidCam, an old Android with a camera app, even a real IP camera. The hub can
  scan the LAN and find them for you.

Both modes land in the same dashboard and the same API.

---

## Features

| | |
|---|---|
| Live grid | MJPEG tiles, per-camera fps / resolution / battery, focus view |
| Motion | on-phone detector for nodes, Pillow-powered detector for pulled cameras, cooldown, event thumbnails |
| Alerts | webhook (JSON POST) and [ntfy](https://ntfy.sh) push notifications |
| Recording | per-camera toggle, hourly `.mjpg` files, 30 s auto-clip on motion, retention + free-space guard |
| Snapshots | one click, saved to `data/snapshots/` |
| Same-network discovery | UDP beacon (port 8098), LAN scan for camera apps, exact provisioning URLs |
| Resilience | node reconnects after hub restarts, frame backpressure, watchdog script for Chrome/ADB |
| Security | access token on every page/API/stream, no external services |
| API | JSON state, MJPEG streams, snapshots, events, recordings — easy Home Assistant integration |
| Guard bridge | `tools/send-to-guard.py` uploads a recording to HosT.ia Guard and prints the alerts |

---

## Requirements

* **Hub computer**: Python 3.9+ (tested on 3.15) on macOS/Linux/Windows.
  Optional: `pillow` for hub-side motion detection, `ffmpeg` for RTSP sources.
* **Phone**: Android 8+ with Chrome, or any phone that can run an MJPEG camera
  app (path B). iPhones work as pull-mode sources with a suitable camera app.
* `adb` (Android platform-tools) for provisioning. Optional but recommended:
  `scrcpy` to see and control a phone whose screen is dead.
* Windows: run the hub with `python -m osbcam.hub`; the shell helpers need
  WSL/Git Bash.

---

## Quick start

```bash
cd "OSB PHONE CLONE"
./run.sh
```

The hub prints its dashboard URL and a phone URL with the access token:

```
Dashboard : http://192.168.0.12:8099/?token=...
Phone node: http://192.168.0.12:8099/node?token=...
```

Open the dashboard in a browser on the same network. It starts empty.

---

## HosT.ia Guard: analiza lo que graba tu móvil

OSB Cam vigila y graba; [HosT.ia Guard](https://gethostia.com/guard) analiza el
vídeo para detectar cobros en efectivo que no cuadran con el TPV. El puente
`tools/send-to-guard.py` sube la grabación `.mjpg` (o un `.mp4`/`.mov`) al API
de Guard, espera el análisis y te devuelve eventos y alertas:

```bash
# la última grabación de la cámara "barra"
python3 tools/send-to-guard.py --latest data/recordings/barra \
    --camera barra --guard https://gethostia.com/api/guard

# un archivo concreto contra tu propia instancia de Guard
python3 tools/send-to-guard.py data/recordings/barra/20261208-18.mjpg \
    --camera barra --guard http://127.0.0.1:8002/v1
```

* `--tenant` (por defecto `1`) y `--timeout` (300 s) son opcionales.
* Solo usa la biblioteca estándar de Python; no necesita instalar nada.
* El puente no borra la grabación original: OSB Cam sigue guardando sus clips.

---

## Path A — zero-install node (best quality, needs ADB)

Chrome only allows camera access on *secure origins*. A plain
`http://192.168.0.12:8099` is not one, so the trick is `adb reverse`: the hub
becomes `http://localhost:8099` **on the phone**, which Chrome treats as secure.

1. **Enable USB debugging once.** Settings → About phone → tap *Build number*
   7×, then Developer options → USB debugging. If the touchscreen is dead, plug
   a USB OTG mouse into the phone to do this, or use `scrcpy` if debugging is
   already on.
2. **Connect the phone** with USB and accept the debugging prompt. Then:

   ```bash
   ./tools/provision-phone.sh --name "Kitchen"
   ```

   The script keeps the screen awake, grants Chrome camera access, sets up
   `adb reverse tcp:8099 tcp:8099`, and opens the node page in Chrome. The
   camera appears in the dashboard within a few seconds.

   The script also tries to tap Chrome's first-run screens and the
   **Allow camera** prompt automatically (`tools/allow-camera.sh`, using
   uiautomator and a small button whitelist). If it cannot find them, tap
   **Allow** once with `scrcpy` or a USB OTG mouse — Chrome remembers it. (The
   Android-level permission is already granted by the script; this is Chrome's
   own site prompt.)

   The phone only shows a small status card, so a dead display does not matter:

   ![Phone-side status HUD](docs/node-hud.png)

   Run the script once per phone with a different `--name`. Each browser keeps
   its own camera id, so names and settings survive reconnects.

3. **Verify / look at the dead screen** from the computer:

   ```bash
   ./tools/phone-screen.sh          # screenshot → /tmp/phone-screen.png
   scrcpy --serial <serial>         # full mouse/keyboard control
   ```

4. **Keep it alive** (Chrome can be killed by Doze, low memory or a reboot):

   ```bash
   ./tools/adb-watchdog.sh --serial <serial> --port 8099 \
     --url "http://localhost:8099/node?name=Kitchen&token=..."
   ```

### Wireless ADB (phone on Wi-Fi, no USB cable)

```bash
adb tcpip 5555
adb connect 192.168.0.44:5555
./tools/provision-phone.sh --serial 192.168.0.44:5555 --name "Hall"
```

The reverse tunnel then runs over Wi-Fi, so the phone can sit anywhere on the
network. Android 11+ wireless debugging needs a one-time `adb pair IP:PORT CODE`
from Developer options.

> If you change the hub's IP, re-run provisioning or give the hub computer a
> DHCP reservation. `tools/find-hub.py` finds the hub's current address from any
> computer on the LAN.

---

## Locked phones — unlock, de-lock, reboot

A locked phone cannot be a camera, and **a secure lock survives a reboot**:
after restarting, Android blocks apps (and credential-encrypted storage) until
the first unlock. So the order is: unlock once over ADB, remove the lock,
reboot and verify, then provision.

### What ADB can see

```bash
adb devices -l
```

* `device` — good.
* `unauthorized` — the phone must accept the "Allow USB debugging" prompt
  (OTG mouse or `scrcpy` if the screen is dead).
* empty — USB debugging is off or the cable is bad. If touch is dead, enable it
  once with a USB OTG mouse (or reset the phone, which erases data).
* Wi-Fi ADB: `adb connect PHONE_IP:5555` (Android 11+ needs a one-time
  `adb pair PHONE_IP:PAIR_PORT CODE`).

OSB Cam cannot and does not bypass locks. You need the phone's own PIN,
password or pattern (or a reset that erases it).

### Unlock once and remove the lock

```bash
./tools/phone-access.sh --status
./tools/phone-access.sh --pin 1234 --disable-lock --reboot --camera-only
```

* `--pin` / `--password` / `--pattern "X,Y X,Y …"` unlocks the phone once.
* `--disable-lock` clears the credential (PIN/password) and disables the
  keyguard, so later reboots go straight to camera duty.
* `--reboot` restarts, waits for `sys.boot_completed`, and verifies that no
  keyguard appears. Exit code `6` means the lock survived.
* `--camera-only` keeps the phone awake on the charger, lowers the (broken)
  screen brightness, disables animations and Doze for Chrome, and keeps Wi-Fi
  on.

Exit codes: `2` no device, `3` unauthorised, `4` several devices, `5` unlock
failed, `6` still locked after reboot.

### One-shot: access + provision

```bash
./tools/phone-camera-mode.sh --pin 1234 --name "Kitchen"
```

This runs the access steps above and then `provision-phone.sh`. Options:
`--no-reboot` (skip the restart test), `--mode app` (IP Webcam path),
`--pattern "..."`, `--no-access` (phone already unlocked).

### Reboot survival / "camera only"

Android does not auto-start Chrome, so pick one arrangement:

* **IP Webcam + start on boot** (recommended for a phone with no computer):
  after `--disable-lock`, enable *Start on boot* in the app. The phone reboots
  and serves MJPEG on its own; the hub finds it with **Scan LAN**.
* **Chrome node + hub-side watchdog** (best image/control): keep the phone on
  USB (or Wi-Fi ADB) and run

  ```bash
  ./tools/adb-watchdog.sh --serial SERIAL --port 8099 \
    --url "http://localhost:8099/node?name=Kitchen&token=YOUR_TOKEN"
  ```

  It waits for boot, re-adds `adb reverse`, relaunches Chrome if it was killed,
  and warns when the phone is locked. Use launchd/systemd so it restarts with
  the hub computer.

Without root, Android does not offer a true single-app kiosk; "camera only" here
means no lock screen, camera app/Chrome as the only visible app, screen on, and
everything else idle. If the phone contains personal data, factory-reset it
first (and remove the Google account) before using it as an appliance — a
lock-free phone gives anyone with physical access full access.

---

## Path B — camera app (fully standalone phone)

This is the most robust option for a truly dead screen, because a native app
owns the camera and serves plain HTTP — no secure-origin restrictions, no
computer needed after setup.

1. Install **IP Webcam** (Android) or any MJPEG camera app. You can install an
   APK over ADB without touching the screen:

   ```bash
   adb install IPWebcam.apk
   adb shell monkey -p com.pas.webcam -c android.intent.category.LAUNCHER 1
   ```

2. Start the server in the app (use `scrcpy` if the screen is dead), enable
   *Start on boot*, and connect the phone to the same Wi-Fi as the hub.
3. In the dashboard press **Scan LAN**. The hub probes ports 8080/8081/8082/
   4747/5000/8090, finds `http://PHONE-IP:8080/video`, and adds it in one click.

You can also enter a URL by hand: **Add camera** → `http://PHONE-IP:8080/video`.

---

## Dashboard

* **Live grid** — one tile per camera. Hover a tile for snapshot, record, focus
  and settings. Badges show `live`, `waiting`, `stale`, `error`.
* **Motion events** — thumbnails with camera, time and score. Click to open the
  full frame. **Clear** deletes them.
* **Settings** — hub name, retention, default recording, motion sensitivity and
  cooldown, webhook URL, ntfy topic.
* **Scan LAN** — finds camera servers on your subnet.
* **Phone setup commands** — ready-to-copy `adb` commands including the token.

### Per-camera settings

Width (160–1920), fps (1–30), JPEG quality, continuous recording, rename,
delete. For node cameras these are pushed to the phone live over the WebSocket;
no reload needed.

---

## Motion, alerts and clips

* Node cameras report motion from the phone's own frame-difference detector
  (no hub CPU cost, works even without Pillow).
* Pulled cameras use Pillow if installed (`pip install pillow`), otherwise the
  dashboard shows `Motion: node-only`.
* Every event saves a JPEG thumbnail to `data/events/` and is listed in the
  dashboard.
* **Webhook**: set a URL in Settings; the hub POSTs:

  ```json
  {
    "app": "osbcam",
    "event": "motion",
    "camera": "cam-abc123",
    "name": "Kitchen",
    "score": 0.0712,
    "at": "2026-12-08T16:26:48",
    "snapshot": "http://192.168.0.12:8099/api/cams/cam-abc123/snapshot.jpg?token=...",
    "stream": "http://192.168.0.12:8099/api/cams/cam-abc123/stream.mjpg?token=..."
  }
  ```

* **ntfy**: put a topic name in Settings and install the ntfy app.
* **Auto clip**: with *Save a 30-second clip when motion is detected* enabled,
  the hub records a short `.mjpg` around the event.

Recordings are plain concatenated JPEGs (`.mjpg`), playable in VLC/ffmpeg:

```bash
ffplay data/recordings/Kitchen-cam-abc123/20261208-16.mjpg
```

---

## Recording 24/7 on a Mac

Two ways, and you can use both:

**1. Hub recorder** — per-camera toggle in the dashboard, or *Settings → Record
every camera by default*. Writes hourly `.mjpg` (concatenated JPEG) files and
30-second clips on motion, with retention and a free-space guard. Simple, and
the events show up in the UI, but JPEG is bulky for 24/7 use.

**2. Dedicated RTSP recorder** — [`tools/record-rtsp.sh`](tools/record-rtsp.sh)
uses ffmpeg **stream copy** (`-c:v copy`), so the CPU stays low and H.264/H.265
is stored untouched in MP4 segments. Ideal for a Mac that records all day:

```bash
./tools/record-rtsp.sh \
  --camera "Salon=rtsp://admin:CLAVE@192.168.0.11:554/LowResolutionVideo" \
  --camera "Almacen=rtsp://admin:CLAVE@192.168.0.12:554/LowResolutionVideo" \
  --out /Volumes/CCTV/osbcam --segment-min 60 --keep-days 14
```

* `--stop` and `--status` control the background recorders.
* `--format mkv` if QuickTime refuses the camera codec (VLC plays both).
* `--cleanup-only` applies retention without recording.
* Files: `Salon-20261208-190000.mp4`, one per hour.
* Logs: `OUT/.recorder/<camera>.log`.

Storage rule of thumb: **1–3 GB per camera per hour** at 1080p; a 1 TB disk
holds about 2–4 weeks of one camera. The script deletes old files
(`--keep-days`) and, if free space drops below `--min-free-gb` (default 5 GB),
the oldest files first.

To point the **hub's** recording elsewhere (external disk/NAS), edit
`data/config.json`:

```json
"recording": { "directory": "/Volumes/CCTV/osbcam-hub" }
```

and restart the hub (the folder is created on startup; if it is unavailable the
hub falls back to `data/recordings`).

For 24/7, run the recorder from launchd/systemd with the same pattern as the
hub (ProgramArguments = `/bin/bash`, `/path/tools/record-rtsp.sh`, the camera
and output arguments; `KeepAlive` / `Restart=always`). The script stays in the
foreground and restarts each camera's ffmpeg if it drops.

### Scheduled windows on another Mac (e.g. Fri/Sat 19:30–02:00)

Copy the `tools` folder to the Mac that will record (it needs Python 3 and
ffmpeg), then install a launchd agent:

```bash
./tools/install-record-schedule.sh \
  --camera "Camara 1=rtsp://admin:CLAVE@192.168.0.11:554/LowResolutionVideo" \
  --out /Volumes/CCTV/osbcam \
  --days fri,sat --start 19:30 --end 02:00 --keep-days 14
```

The scheduler checks the clock every 20 s and records:

* **Friday 19:30 → Saturday 02:00**
* **Saturday 19:30 → Sunday 02:00**

It starts `caffeinate` while recording (so the Mac does not idle-sleep), stops
the recorder outside the window, and survives reboots (launchd `KeepAlive`).
Check or remove it with:

```bash
python3 tools/record-schedule.py --check --days fri,sat --start 19:30 --end 02:00
./tools/install-record-schedule.sh --uninstall
tail -f ~/Library/Logs/osbcam-record.log
```

If the Mac is asleep at 19:30 it will not wake by itself: disable automatic
sleep for that Mac (or use `sudo pmset repeat wakeorpoweron FS 19:25:00`).
The camera URL/password lives in the plist (`chmod 600`).

---

## Home Assistant

```yaml
camera:
  - platform: generic
    name: Kitchen Phone
    still_image_url: http://192.168.0.12:8099/api/cams/cam-abc123/snapshot.jpg?token=YOUR_TOKEN
    stream_source: http://192.168.0.12:8099/api/cams/cam-abc123/stream.mjpg?token=YOUR_TOKEN
```

The MJPEG URL also works in VLC, ffmpeg, Motion, ZoneMinder, Frigate (via
ffmpeg), etc.

---

## API

All endpoints require the token (`?token=`, `X-OSB-Token` header, or the cookie
set when you open the dashboard). `/health` is public.

| Method | Path | Purpose |
|---|---|---|
| GET | `/health` | liveness + version |
| GET | `/api/state` | hub, cameras, events, storage |
| GET | `/api/cams` | camera list |
| POST | `/api/cams` | add `{name,url,kind?,fps?}` |
| GET | `/api/cams/<id>` | one camera |
| POST | `/api/cams/<id>` | update `{name,width,fps,quality,record,url?}` |
| DELETE | `/api/cams/<id>` | remove (node is told to stop) |
| GET | `/api/cams/<id>/stream.mjpg` | live MJPEG |
| GET | `/api/cams/<id>/latest.jpg` | latest frame |
| GET | `/api/cams/<id>/snapshot.jpg` | same as latest (for generic cameras) |
| POST | `/api/cams/<id>/snapshot` | save a snapshot to disk |
| GET | `/api/events?limit=40` | motion events |
| GET | `/media/events/<id>.jpg` | event thumbnail |
| GET | `/api/recordings` | recorded clips |
| GET | `/media/recordings/<file>` | download a `.mjpg` clip |
| GET | `/api/scan` | scan the LAN for camera servers |
| GET | `/api/config` | config (token masked) |
| POST | `/api/config` | update name/recording/motion/notify |
| GET | `/api/provision?name=X` | ready-to-use phone URLs and commands |
| GET | `/ws/node` | node WebSocket (token required) |

---

## Hub configuration

Created automatically in `data/config.json`:

```json
{
  "name": "OSB Cam Hub",
  "token": "auto-generated",
  "port": 8099,
  "recording": { "retention_days": 7, "auto_record": false, "auto_record_events": true, "directory": "" },
  "motion": { "enabled": true, "cooldown_s": 20, "min_score": 0.02, "hub_side": true },
  "notify": { "webhook": "", "ntfy_topic": "" },
  "defaults": { "fps": 10, "quality": 0.6, "width": 640 }
}
```

CLI options: `--port`, `--data`, `--name`, `--token`, `--no-auth`, `--open`,
`--verbose`. `./run.sh --help` for the list.

---

## Run it at startup

**macOS (launchd)** — save as `~/Library/LaunchAgents/com.osbcam.hub.plist`,
adjust the paths, then `launchctl load ~/Library/LaunchAgents/com.osbcam.hub.plist`:

```xml
<?xml version="1.0" encoding="UTF-8"?>
<!DOCTYPE plist PUBLIC "-//Apple//DTD PLIST 1.0//EN" "http://www.apple.com/DTDs/PropertyList-1.0.dtd">
<plist version="1.0">
<dict>
  <key>Label</key><string>com.osbcam.hub</string>
  <key>ProgramArguments</key>
  <array>
    <string>/usr/bin/python3</string>
    <string>-m</string><string>osbcam.hub</string>
    <string>--port</string><string>8099</string>
    <string>--data</string><string>/Users/you/OSB PHONE CLONE/data</string>
  </array>
  <key>WorkingDirectory</key><string>/Users/you/OSB PHONE CLONE</string>
  <key>RunAtLoad</key><true/>
  <key>KeepAlive</key><true/>
  <key>StandardOutPath</key><string>/tmp/osbcam.log</string>
  <key>StandardErrorPath</key><string>/tmp/osbcam.err</string>
</dict>
</plist>
```

**Linux (systemd)** — `/etc/systemd/system/osbcam.service`:

```ini
[Unit]
Description=OSB Cam hub
After=network-online.target

[Service]
WorkingDirectory=/opt/osbcam
ExecStart=/usr/bin/python3 -m osbcam.hub --port 8099 --data /var/lib/osbcam
Restart=always

[Install]
WantedBy=multi-user.target
```

Then `sudo systemctl enable --now osbcam`.

For the phones, add `tools/adb-watchdog.sh` to the same startup mechanism so
Chrome is relaunched if Android kills it.

---

## Troubleshooting

| Symptom | Fix |
|---|---|
| Dashboard tile says `waiting` | Node: check `adb reverse --list`, Chrome launched, camera appops. Pull: check the URL in a browser. |
| Node page says *insecure origin* | Chrome blocks cameras on `http://LAN-IP`. Use `adb reverse` + `http://localhost:8099/node`, or path B. |
| Chrome shows a welcome screen | Tap through it once with `scrcpy` — it injects mouse/touch input, so the dead screen does not matter. |
| Chrome asks for camera permission | Tap **Allow** once (scrcpy/OTG mouse). The script already granted the Android permission; this is Chrome's per-site prompt. |
| Stream stops when screen sleeps | The provisioning script sets `svc power stayon true`; also whitelist Chrome from battery optimisation. Run the watchdog. |
| Phone vanished after reboot | Chrome is not auto-started by Android. Run `adb-watchdog.sh` on the hub computer, or use path B with the app's *start on boot*. |
| Scan finds nothing | Phone must be on the same /24 as the hub; some apps use another port — add the URL manually. VPNs and client-isolated Wi-Fi block LAN traffic. |
| Motion never triggers for a pulled camera | Install Pillow on the hub (`pip install pillow`) and restart. Node cameras don't need it. |
| Port already in use | `./run.sh --port 8100`, then re-provision phones. |
| RTSP camera won't connect | Install ffmpeg on the hub and check the URL with `ffplay`. |
| Forgot the token | `cat data/config.json` or restart with `--no-auth` (trusted LAN only). |

Battery is exposed per camera (Chrome's Battery API on the phone). Keep phones
on chargers; a phone that dies is just a phone again.

---

## Security & privacy

* Everything stays on your LAN. There is no cloud component and no telemetry.
* The token protects the dashboard, API, WebSocket and streams. Anyone with the
  token can watch the cameras, so treat the dashboard URL like a password.
* Video goes over plain HTTP/WS on the LAN. For remote access, put the hub
  behind a VPN (WireGuard/Tailscale) rather than exposing it to the internet.
* Open the hub's firewall port only on trusted networks.
* Deleting a camera tells the phone to stop streaming; reload the node page to
  restart it.

---

## Testing

Two self-contained test suites, both run against real servers (no mocks):

```bash
python3 tools/smoke-test.py     # hub checks: auth, ingest, MJPEG, motion,
                                # webhook, recording, snapshots, scan, discovery
python3 tools/browser-test.py   # real headless Chrome with a fake camera:
                                # getUserMedia → JPEG → WS → dashboard + screenshots
```

`browser-test.py` writes `artifacts/node.png` and `artifacts/dashboard.png`.
It also restarts the hub mid-test to prove the phone reconnects by itself.
Recorded results: [`docs/verification.md`](docs/verification.md).

Useful manual simulators:

```bash
python3 tools/sim-phone.py --port 8080           # fake IP Webcam (MJPEG)
python3 tools/fake-node.py --hub http://HUB:8099 --name "Test Phone"
python3 tools/find-hub.py --timeout 5            # UDP beacon discovery
```

---

## Project layout

```
osbcam/
  hub.py            HTTP + WebSocket server, cameras, recording, routes
  mjpeg.py          frame bus, MJPEG parser, RTSP via ffmpeg, LAN scanner
  detect.py         optional Pillow motion detector
  store.py          config, cameras, events, storage, retention
  discovery.py      UDP beacon + listener
  ws.py             RFC 6455 server implementation (no dependencies)
  web/
    dashboard.html  dashboard shell
    dashboard.js    live grid, dialogs, events, scan, settings
    node.html/.js   phone page: camera, motion, reconnect, HUD
    node-sw.js      offline cache so the page survives hub restarts
    style.css       everything
tools/
  phone-lib.sh        shared ADB unlock/lock/reboot helpers
  phone-access.sh     unlock, disable the lock, camera tweaks, reboot + verify
  phone-camera-mode.sh  one-shot access + provisioning for locked phones
  provision-phone.sh  one-shot ADB provisioning for a broken screen
  record-rtsp.sh      record RTSP cameras to MP4 segments (ffmpeg copy)
  record-schedule.py  record only on selected days/times (Fri/Sat 19:30–02:00)
  install-record-schedule.sh  install that schedule as a launchd agent
  find-cameras.py     discover ONVIF/RTSP/MJPEG cameras on a LAN
  test-rtsp.py        try the common RTSP paths of a camera
  adb-watchdog.sh     keep reverse tunnel + Chrome alive (boot/lock aware)
  allow-camera.sh     tap Chrome's welcome + camera-permission dialogs
  phone-screen.sh     screenshots of a dead screen
  smoke-test.py       hub end-to-end tests
  browser-test.py     Chrome end-to-end test + screenshots
  sim-phone.py        fake IP Webcam server
  fake-node.py        fake phone node (WebSocket)
  find-hub.py         beacon discovery
  framefeed.py        shared synthetic video feed (ffmpeg / sample JPEG)
  send-to-guard.py    upload a recording to the HosT.ia Guard API (alerts included)
data/                 created at runtime: config, cameras, events, recordings
docs/                 screenshots used in this README
artifacts/            screenshots generated by browser-test.py
```

---

## Limitations

* Node mode needs ADB once (and ideally a watchdog) because Chrome does not
  auto-start on boot. Path B removes that dependency.
* No audio, no pan/tilt/zoom, no IR control — those need hardware support.
* Camera quality/fps depend on the phone and Chrome; 640×360 @ 10 fps is a good
  default for old hardware (adjust per camera).
* Hub-side motion detection needs Pillow; node motion works everywhere.
* The LAN scanner assumes a `/24` subnet and standard camera-app ports.
* MJPEG recordings are easy to store but must be remuxed for browsers:
  `ffmpeg -i clip.mjpg -c:v libx264 clip.mp4`.

---

Built and verified on macOS 26.3, Python 3.15, Chrome 158 (headless fake
camera). See `docs/node-hud.png` for the phone-side HUD.

---

License: [MIT](LICENSE).
