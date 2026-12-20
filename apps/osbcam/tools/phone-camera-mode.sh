#!/usr/bin/env bash
# One-shot: unlock a locked phone, remove the lock, make it reboot-proof, and
# turn it into a camera on the hub.
#
#   ./tools/phone-camera-mode.sh --pin 1234 --name "Kitchen"
#   ./tools/phone-camera-mode.sh --pin 1234 --name "Hall" --no-reboot
#   ./tools/phone-camera-mode.sh --pattern "300,900 540,900 780,1200" --name "Patio"
#   ./tools/phone-camera-mode.sh --no-access --name "Office"   # already unlocked
#
# Steps: access (unlock + disable lock + camera tweaks + reboot/verify) then
# provision (adb reverse + Chrome node page or IP Webcam guidance).

set -euo pipefail
HERE="$(cd "$(dirname "$0")" && pwd)"
. "$HERE/phone-lib.sh"

PIN=""
PASSWORD=""
PATTERN=""
SERIAL="${ANDROID_SERIAL:-}"
NAME="Phone 1"
PORT="${OSB_PORT:-8099}"
MODE="node"
REBOOT=1
NO_ACCESS=0
DRY_RUN="${DRY_RUN:-0}"

say()  { printf '\033[1;32m==>\033[0m %s\n' "$*"; }
warn() { printf '\033[1;33m[!]\033[0m %s\n' "$*"; }
die()  { printf '\033[1;31m[x]\033[0m %s\n' "$*" >&2; exit "${2:-1}"; }

usage() {
  cat <<'EOF'
Usage: phone-camera-mode.sh [options]

  --pin PIN             Unlock / clear the numeric PIN
  --password PASS       Unlock / clear a password
  --pattern "X,Y X,Y…"  Unlock by drawing a pattern (screen coordinates)
  --name NAME           Camera name in the dashboard (default "Phone 1")
  --port PORT           Hub port (default 8099)
  --serial SERIAL       ADB serial / IP:PORT (default: the only device)
  --mode node|app       node = Chrome node page (default), app = IP Webcam guidance
  --no-reboot           Do not reboot after removing the lock
  --no-access           Skip unlocking/lock removal (phone already unlocked)
  --dry-run             Print commands without touching the phone
  -h, --help            This help

Notes:
  * Removing the lock is what makes a reboot headless: a secure lock blocks
    apps and storage until the first unlock.
  * If adb says "unauthorized", accept the USB debugging dialog with an OTG
    mouse or scrcpy first.  If there is no adb at all, use an OTG mouse to
    enable USB debugging (or factory reset, which erases the phone).
EOF
}

while [ $# -gt 0 ]; do
  case "$1" in
    --pin) PIN="${2:?}"; shift 2 ;;
    --password) PASSWORD="${2:?}"; shift 2 ;;
    --pattern) PATTERN="${2:?}"; shift 2 ;;
    --name) NAME="${2:?}"; shift 2 ;;
    --port) PORT="${2:?}"; shift 2 ;;
    --serial) SERIAL="${2:?}"; shift 2 ;;
    --mode) MODE="${2:?}"; shift 2 ;;
    --no-reboot) REBOOT=0; shift ;;
    --no-access) NO_ACCESS=1; shift ;;
    --dry-run) DRY_RUN=1; shift ;;
    -h|--help) usage; exit 0 ;;
    *) echo "unknown option: $1" >&2; usage; exit 2 ;;
  esac
done

case "$MODE" in
  node|app) ;;
  *) die "--mode must be node or app" 2 ;;
esac

if [ "$DRY_RUN" = "1" ] && [ -z "$SERIAL" ]; then
  SERIAL="SERIAL"
fi

# Resolve once so both sub-scripts talk to the same phone.
if [ "$NO_ACCESS" = "0" ] && [ "$DRY_RUN" = "0" ]; then
  rc=0
  phone_resolve_serial || rc=$?
  if [ "$rc" -ne 0 ]; then
    die "No single adb device found (run ./tools/phone-access.sh --status for details)." 2
  fi
fi

if [ "$NO_ACCESS" = "0" ]; then
  access_args=(--serial "$SERIAL" --disable-lock --camera-only)
  [ "$REBOOT" = "1" ] && access_args+=(--reboot)
  [ "$DRY_RUN" = "1" ] && access_args+=(--dry-run)
  [ -n "$PIN" ] && access_args+=(--pin "$PIN")
  [ -n "$PASSWORD" ] && access_args+=(--password "$PASSWORD")
  [ -n "$PATTERN" ] && access_args+=(--pattern "$PATTERN")

  say "Step 1/2: unlocking and preparing the phone"
  if ! "$HERE/phone-access.sh" "${access_args[@]}"; then
    die "Phone access failed; fix that before provisioning (see messages above)." 5
  fi
else
  say "Skipping lock handling (--no-access)"
fi

say "Step 2/2: provisioning the camera"
if [ "$MODE" = "app" ]; then
  exec "$HERE/provision-phone.sh" --mode app --serial "$SERIAL" --name "$NAME" --port "$PORT"
fi

prov_args=(--serial "$SERIAL" --name "$NAME" --port "$PORT")
[ "$DRY_RUN" = "1" ] && prov_args+=(--dry-run)
exec "$HERE/provision-phone.sh" "${prov_args[@]}"
