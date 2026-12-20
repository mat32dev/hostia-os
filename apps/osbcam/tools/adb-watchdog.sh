#!/usr/bin/env bash
# Keep a broken-screen phone node alive: re-establishes adb reverse and
# re-opens the node page when Chrome gets killed (doze, low memory, reboot).
#
#   ./tools/adb-watchdog.sh --serial 192.168.0.44:5555 --port 8099 \
#       --url "http://localhost:8099/node?name=Kitchen&token=ABC123"
#
# Run it on the hub computer (nohup / launchd / a tmux pane).  For Wi-Fi ADB,
# first pair once: adb pair PHONE_IP:PAIR_PORT, then adb connect PHONE_IP:5555.

set -uo pipefail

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
SERIAL="${ANDROID_SERIAL:-}"
PORT="${OSB_PORT:-8099}"
LOCAL_PORT="${OSB_LOCAL_PORT:-$PORT}"
INTERVAL=30
URL=""
BROWSER="com.android.chrome"

usage() {
  cat <<'EOF'
Usage: adb-watchdog.sh [options]

  --serial SERIAL   ADB serial or IP:PORT (default: first device)
  --port PORT       Hub port (default 8099)
  --local-port PORT Phone-side port for adb reverse (default = --port)
  --url URL         Node page URL to (re)open
  --browser PKG     Browser package (default com.android.chrome)
  --interval SEC    Check interval (default 30)
  -h, --help        This help
EOF
}

while [ $# -gt 0 ]; do
  case "$1" in
    --serial) SERIAL="${2:?}"; shift 2 ;;
    --port) PORT="${2:?}"; LOCAL_PORT="$PORT"; shift 2 ;;
    --local-port) LOCAL_PORT="${2:?}"; shift 2 ;;
    --url) URL="${2:?}"; shift 2 ;;
    --browser) BROWSER="${2:?}"; shift 2 ;;
    --interval) INTERVAL="${2:?}"; shift 2 ;;
    -h|--help) usage; exit 0 ;;
    *) echo "unknown option: $1" >&2; usage; exit 2 ;;
  esac
done

log() { printf '[%s] %s\n' "$(date '+%H:%M:%S')" "$*"; }
adb_() { "$ADB" -s "$SERIAL" "$@"; }

command -v "$ADB" >/dev/null || { echo "adb not found" >&2; exit 1; }

if [ -z "$SERIAL" ]; then
  SERIAL="$("$ADB" devices | awk 'NR>1 && $2=="device" {print $1; exit}')"
fi
[ -n "$SERIAL" ] || { echo "no device; pass --serial" >&2; exit 1; }
if [ -z "$URL" ]; then
  echo "warning: no --url given; the watchdog will only fix adb reverse" >&2
fi

log "watchdog started for $SERIAL (every ${INTERVAL}s)"
while true; do
  if ! "$ADB" devices | awk 'NR>1 && $2=="device" {print $1}' | grep -qx "$SERIAL"; then
    if [[ "$SERIAL" == *:* ]]; then
      log "device offline, trying adb connect $SERIAL"
      "$ADB" connect "$SERIAL" >/dev/null 2>&1 || true
    else
      log "device offline (USB?)"
    fi
    sleep "$INTERVAL"
    continue
  fi

  boot="$(adb_ shell getprop sys.boot_completed 2>/dev/null | tr -d '\r')"
  if [ "$boot" != "1" ]; then
    log "phone is still booting; waiting"
    sleep "$INTERVAL"
    continue
  fi

  if adb_ shell dumpsys window policy 2>/dev/null | grep -qiE 'mShowingLockscreen=true|mKeyguardShowing=true|isStatusBarKeyguard=true'; then
    log "phone is LOCKED; the camera cannot start until it is unlocked"
    log "  fix once: ./tools/phone-access.sh --pin PIN --disable-lock --reboot --camera-only"
    sleep "$INTERVAL"
    continue
  fi

  if ! adb_ reverse --list 2>/dev/null | grep -q "tcp:$LOCAL_PORT tcp:$PORT"; then
    log "restoring adb reverse tcp:$LOCAL_PORT -> tcp:$PORT"
    adb_ reverse "tcp:$LOCAL_PORT" "tcp:$PORT" >/dev/null 2>&1 || log "reverse failed"
  fi

  if [ -n "$URL" ]; then
    if adb_ shell dumpsys activity activities 2>/dev/null | grep -qi "com.android.chrome"; then
      :
    else
      log "Chrome not in foreground, relaunching node page"
      adb_ shell "am start -a android.intent.action.VIEW -d '$URL' -p $BROWSER" >/dev/null 2>&1 \
        || log "launch failed"
    fi
  fi

  adb_ shell svc power stayon true >/dev/null 2>&1 || true
  sleep "$INTERVAL"
done
