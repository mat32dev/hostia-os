#!/usr/bin/env bash
# Provision a broken-screen Android phone as an OSB Cam node.
#
# Everything is done from the computer over ADB, so the phone's screen and
# touchscreen can be dead.  The trick that makes browser camera capture work on
# a plain-HTTP LAN is `adb reverse`: the hub becomes http://localhost:8099 on
# the phone, and localhost counts as a secure origin for Chrome.
#
#   ./tools/provision-phone.sh --name "Kitchen" 
#   ./tools/provision-phone.sh --name "Hall" --serial 192.168.0.44:5555
#   ./tools/provision-phone.sh --mode app          # IP Webcam instructions
#
# Requires: adb (brew install --cask android-platform-tools)

set -euo pipefail

SCRIPT_DIR="$(cd "$(dirname "$0")" && pwd)"
# Work from the repository root so data/config.json is found from anywhere.
cd "$SCRIPT_DIR/.."

ADB="${ADB:-adb}"
# Prefer the standard Android SDK location when adb is not on PATH.
if ! command -v "$ADB" >/dev/null 2>&1; then
  for candidate in \
    "$HOME/Library/Android/sdk/platform-tools/adb" \
    "/usr/local/share/android-sdk/platform-tools/adb" \
    "/opt/android-sdk/platform-tools/adb" \
    "/usr/local/bin/adb" "/opt/homebrew/bin/adb"; do
    if [ -x "$candidate" ]; then ADB="$candidate"; break; fi
  done
fi
PORT="${OSB_PORT:-8099}"
DATA_DIR="${OSB_DATA:-data}"
NAME="Phone 1"
TOKEN=""
HUB_URL=""
SERIAL="${ANDROID_SERIAL:-}"
MODE="node"
BROWSER="com.android.chrome"
DRY_RUN=0
SKIP_REVERSE=0
AUTO_PERMIT=1

# Shared lock/reboot helpers (phone-lib.sh).
. "$SCRIPT_DIR/phone-lib.sh"

usage() {
  cat <<'EOF'
Usage: provision-phone.sh [options]

Options:
  --name NAME        Camera name shown in the dashboard (default "Phone 1")
  --port PORT        Hub port (default 8099)
  --token TOKEN      Hub token (default: read from data/config.json)
  --hub-url URL      Hub base URL (default: auto-detected LAN address)
  --serial SERIAL    ADB serial / IP:PORT (default: the only attached device)
  --mode node|app    node = hub web app (default), app = IP Webcam guidance
  --browser PKG      Browser package to launch (default com.android.chrome)
  --no-reverse       Do not run adb reverse (phone must reach the hub on Wi-Fi)
  --dry-run          Print commands instead of running them
  -h, --help         This help

Typical use:
  ./tools/provision-phone.sh --name "Kitchen"
  scrcpy --serial <serial>            # optional: see/control the dead screen
  ./tools/phone-screen.sh             # or just grab one screenshot

Locked phone? Use the one-shot camera mode (unlock, remove lock, reboot, provision):
  ./tools/phone-camera-mode.sh --pin 1234 --name "Kitchen"

After a reboot, re-run this script or keep tools/adb-watchdog.sh running.
EOF
}

while [ $# -gt 0 ]; do
  case "$1" in
    --name) NAME="${2:?}"; shift 2 ;;
    --port) PORT="${2:?}"; shift 2 ;;
    --token) TOKEN="${2:?}"; shift 2 ;;
    --hub-url) HUB_URL="${2:?}"; shift 2 ;;
    --serial) SERIAL="${2:?}"; shift 2 ;;
    --mode) MODE="${2:?}"; shift 2 ;;
    --browser) BROWSER="${2:?}"; shift 2 ;;
    --no-reverse) SKIP_REVERSE=1; shift ;;
    --no-auto-permit) AUTO_PERMIT=0; shift ;;
    --dry-run) DRY_RUN=1; shift ;;
    -h|--help) usage; exit 0 ;;
    *) echo "Unknown option: $1" >&2; usage; exit 2 ;;
  esac
done

say()  { printf '\033[1;32m==>\033[0m %s\n' "$*"; }
warn() { printf '\033[1;33m[!]\033[0m %s\n' "$*"; }
die()  { printf '\033[1;31m[x]\033[0m %s\n' "$*" >&2; exit 1; }

run() {
  if [ "$DRY_RUN" = "1" ]; then
    printf '    adb -s %s %s\n' "$SERIAL" "${*:2}"
  else
    "$@"
  fi
}

# ---------------------------------------------------------------- hub details
if [ -z "$TOKEN" ] && [ -f "$DATA_DIR/config.json" ]; then
  TOKEN="$(python3 - "$DATA_DIR/config.json" <<'PY' 2>/dev/null || true
import json, sys
try:
    print(json.load(open(sys.argv[1])).get("token", ""))
except Exception:
    pass
PY
)"
fi

if [ -z "$HUB_URL" ]; then
  if python3 -c 'import osbcam' >/dev/null 2>&1; then
    HUB_URL="http://$(python3 -c 'from osbcam.mjpeg import local_ip; print(local_ip())'):$PORT"
  else
    HUB_URL="http://$(ipconfig getifaddr en0 2>/dev/null || hostname -I 2>/dev/null | awk '{print $1}'):$PORT"
  fi
fi
HUB_URL="${HUB_URL%/}"

if [ -n "$TOKEN" ]; then
  WIFI_URL="$HUB_URL/node?name=$(python3 -c 'import sys,urllib.parse;print(urllib.parse.quote(sys.argv[1]))' "$NAME")&token=$TOKEN"
  USB_URL="http://localhost:$PORT/node?name=$(python3 -c 'import sys,urllib.parse;print(urllib.parse.quote(sys.argv[1]))' "$NAME")&token=$TOKEN"
else
  WIFI_URL="$HUB_URL/node?name=$(python3 -c 'import sys,urllib.parse;print(urllib.parse.quote(sys.argv[1]))' "$NAME")"
  USB_URL="http://localhost:$PORT/node?name=$(python3 -c 'import sys,urllib.parse;print(urllib.parse.quote(sys.argv[1]))' "$NAME")"
fi

if [ "$MODE" = "app" ]; then
  cat <<EOF

Camera-app mode (works on any Android phone, no computer needed afterwards)
=========================================================================
1. On the phone (use scrcpy if the screen is dead):
     adb install IPWebcam.apk          # or install "IP Webcam" from Play Store
     adb shell monkey -p com.pas.webcam -c android.intent.category.LAUNCHER 1
   In the app: "Start server", enable "Start on boot", note the port (8080).

2. Keep the phone on the same Wi-Fi as the hub, then in the dashboard press
   "Scan LAN" — the hub finds http://PHONE-IP:8080/video and adds it.

   Hub:    $HUB_URL/
   Or add manually: http://PHONE-IP:8080/video

3. The app's MJPEG stream is plain HTTP, so no Chrome camera restrictions apply.

EOF
  exit 0
fi

# ---------------------------------------------------------------- adb checks
if ! command -v "$ADB" >/dev/null 2>&1; then
  if [ "$DRY_RUN" = "1" ]; then
    warn "adb not found — printing commands anyway (dry run)"
    SERIAL="${SERIAL:-SERIAL}"
  else
    die "adb not found. Install it with: brew install --cask android-platform-tools"
  fi
fi

if [ -z "$SERIAL" ]; then
  DEVICES=()
  while IFS= read -r line; do
    [ -n "$line" ] && DEVICES+=("$line")
  done < <("$ADB" devices | awk 'NR>1 && $2=="device" {print $1}')
  if [ "${#DEVICES[@]}" -eq 0 ]; then
    "$ADB" devices
    die "No phone detected. Connect USB, enable Developer options > USB debugging, and accept the prompt (use scrcpy if needed)."
  elif [ "${#DEVICES[@]}" -gt 1 ]; then
    printf 'Multiple devices:\n'
    printf '  %s\n' "${DEVICES[@]}"
    die "Choose one with --serial SERIAL"
  fi
  SERIAL="${DEVICES[0]}"
fi

adb_() { "$ADB" -s "$SERIAL" "$@"; }

say "Phone: $SERIAL"
say "Hub:   $HUB_URL"
[ -n "$TOKEN" ] && say "Token: ${TOKEN:0:4}…" || warn "No token found in $DATA_DIR/config.json — pass --token if auth is enabled"

# ------------------------------------------------------------- keep it awake
say "Keeping the screen awake and disabling doze for Chrome"
run adb_ shell svc power stayon true || warn "could not set stayon"
run adb_ shell settings put system screen_off_timeout 2147483647 || true
run adb_ shell settings put global stay_on_while_plugged_in 7 || true
run adb_ shell dumpsys deviceidle whitelist +com.android.chrome >/dev/null 2>&1 || true
run adb_ shell input keyevent KEYCODE_WAKEUP || true
run adb_ shell wm dismiss-keyguard || true

if [ "$DRY_RUN" = "0" ] && phone_state >/dev/null 2>&1 && phone_locked; then
  warn "The phone is LOCKED. Chrome and camera apps cannot start before unlocking."
  warn "Fix it with: ./tools/phone-access.sh --pin YOUR_PIN --disable-lock --reboot --camera-only"
  warn "or the one-shot: ./tools/phone-camera-mode.sh --pin YOUR_PIN --name \"$NAME\""
fi

# ---------------------------------------------------------- camera permission
say "Granting camera/audio app-ops to $BROWSER"
run adb_ shell appops set "$BROWSER" CAMERA allow || warn "appops CAMERA failed (grant manually via scrcpy)"
run adb_ shell appops set "$BROWSER" RECORD_AUDIO deny >/dev/null 2>&1 || true
run adb_ shell pm grant "$BROWSER" android.permission.CAMERA 2>/dev/null || true

# -------------------------------------------------------------- reverse port
if [ "$SKIP_REVERSE" = "0" ]; then
  say "Mapping hub to http://localhost:$PORT on the phone (adb reverse)"
  run adb_ reverse "tcp:$PORT" "tcp:$PORT"
  if [ "$DRY_RUN" = "0" ]; then
    adb_ reverse --list | grep -q "tcp:$PORT" || warn "adb reverse did not register"
  fi
  LAUNCH_URL="$USB_URL"
else
  warn "--no-reverse: the phone must reach $HUB_URL on Wi-Fi; Chrome may block the camera on plain HTTP"
  LAUNCH_URL="$WIFI_URL"
fi

# --------------------------------------------------------------- launch page
say "Launching the node page in $BROWSER"
if [ "$DRY_RUN" = "1" ]; then
  printf '    adb -s %s shell "am start -a android.intent.action.VIEW -d %s -p %s"\n' \
    "$SERIAL" "'$LAUNCH_URL'" "$BROWSER"
else
  adb_ shell "am start -a android.intent.action.VIEW -d '$LAUNCH_URL' -p $BROWSER" \
    || warn "Could not launch $BROWSER. Is it installed? Try --browser com.chrome.beta"
fi

# ---------------------------------------------------- Chrome permission dialogs
if [ "$AUTO_PERMIT" = "1" ] && [ "$DRY_RUN" = "0" ]; then
  say "Looking for Chrome's camera permission / welcome dialogs"
  if "$SCRIPT_DIR/allow-camera.sh" --serial "$SERIAL" --timeout 25; then
    :
  else
    warn "Could not confirm the camera page. Use ./tools/phone-screen.sh or scrcpy."
    warn "If Chrome shows a permission prompt, tap Allow once; it is remembered."
  fi
fi

# ------------------------------------------------------------------- verify
if [ "$DRY_RUN" = "0" ]; then
  sleep 2
  say "Checking what is on screen (screenshot saved to /tmp/osb-provision.png)"
  if adb_ exec-out screencap -p > /tmp/osb-provision.png 2>/dev/null; then
    echo "    screenshot: /tmp/osb-provision.png"
  fi
  if command -v curl >/dev/null 2>&1 && [ -n "$TOKEN" ]; then
    echo "    hub state:  curl -s '$HUB_URL/api/state?token=$TOKEN'"
  fi
fi

if [ -n "$TOKEN" ]; then
  DASH_URL="$HUB_URL/?token=$TOKEN"
else
  DASH_URL="$HUB_URL/"
fi

cat <<EOF

Note: the first time Chrome opens the node page it asks for camera permission.
Tap "Allow" once with scrcpy / an OTG mouse; Chrome remembers it afterwards.

Done. Watch the phone appear in the dashboard:
  $DASH_URL

If the phone screen is dead, use scrcpy to see/tap it:
  adb -s $SERIAL reverse tcp:5555 tcp:5555   # optional
  scrcpy --serial $SERIAL

To keep the stream alive across reboots and crashes, run:
  ./tools/adb-watchdog.sh --serial $SERIAL --port $PORT --url "$LAUNCH_URL"

EOF
