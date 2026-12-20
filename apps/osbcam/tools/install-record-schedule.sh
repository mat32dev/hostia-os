#!/usr/bin/env bash
# Install (or remove) the weekly RTSP recording schedule on THIS Mac via launchd.
#
# Copy the `tools` folder to the Mac that will record, install ffmpeg, then:
#
#   ./tools/install-record-schedule.sh \
#     --camera "Camara 1=rtsp://admin:CLAVE@192.168.0.11:554/LowResolutionVideo" \
#     --out /Volumes/CCTV/osbcam \
#     --days fri,sat --start 19:30 --end 02:00 --keep-days 14
#
#   ./tools/install-record-schedule.sh --uninstall
#
# The Mac must stay awake/on at the start time; see the notes printed at the end.

set -euo pipefail
HERE="$(cd "$(dirname "$0")" && pwd)"
LABEL="${OSB_LABEL:-com.osbcam.record}"
PLIST="$HOME/Library/LaunchAgents/$LABEL.plist"
LOG="$HOME/Library/Logs/osbcam-record.log"
OUT="${OSB_RECORDINGS:-$HOME/Movies/OSBCam}"
DAYS="fri,sat"
START="19:30"
END="02:00"
SEGMENT_MIN=60
KEEP_DAYS=14
FORMAT="mp4"
PYTHON="${PYTHON:-}"
DRY_RUN=0
UNINSTALL=0
declare -a CAMERAS=()

say()  { printf '\033[1;32m==>\033[0m %s\n' "$*"; }
warn() { printf '\033[1;33m[!]\033[0m %s\n' "$*"; }
die()  { printf '\033[1;31m[x]\033[0m %s\n' "$*" >&2; exit 1; }

usage() {
  cat <<'EOF'
Usage: install-record-schedule.sh --camera "NAME=rtsp://..." [options]

  --camera NAME=URL      Camera to record (repeatable)
  --out DIR              Output folder (default ~/Movies/OSBCam)
  --days fri,sat         Days the recording window starts (default fri,sat)
  --start 19:30          Start time, local Mac time
  --end 02:00            End time (next day when earlier than start)
  --segment-min 60       Minutes per file
  --keep-days 14         Delete older files
  --format mp4|mkv       Container (default mp4)
  --label LABEL          launchd label (default com.osbcam.record)
  --python PATH          Python 3 interpreter (default: python3)
  --dry-run              Print the plist without installing
  --uninstall            Unload and remove the schedule
  -h, --help             This help

After installing:
  tail -f ~/Library/Logs/osbcam-record.log
  launchctl print gui/$(id -u)/com.osbcam.record
EOF
}

while [ $# -gt 0 ]; do
  case "$1" in
    --camera) CAMERAS+=("${2:?}"); shift 2 ;;
    --out) OUT="${2:?}"; shift 2 ;;
    --days) DAYS="${2:?}"; shift 2 ;;
    --start) START="${2:?}"; shift 2 ;;
    --end) END="${2:?}"; shift 2 ;;
    --segment-min) SEGMENT_MIN="${2:?}"; shift 2 ;;
    --keep-days) KEEP_DAYS="${2:?}"; shift 2 ;;
    --format) FORMAT="${2:?}"; shift 2 ;;
    --label) LABEL="${2:?}"; shift 2 ;;
    --python) PYTHON="${2:?}"; shift 2 ;;
    --dry-run) DRY_RUN=1; shift ;;
    --uninstall) UNINSTALL=1; shift ;;
    -h|--help) usage; exit 0 ;;
    *) die "unknown option: $1 (try --help)" 2 ;;
  esac
done

PLIST="$HOME/Library/LaunchAgents/$LABEL.plist"

xml_escape() {
  printf '%s' "$1" | sed -e 's/&/\&amp;/g' -e 's/</\&lt;/g' -e 's/>/\&gt;/g' -e 's/"/\&quot;/g'
}

uninstall() {
  say "Unloading $LABEL"
  launchctl bootout "gui/$(id -u)/$LABEL" 2>/dev/null || true
  launchctl unload -w "$PLIST" 2>/dev/null || true
  if [ -f "$PLIST" ]; then
    rm -f "$PLIST"
    say "Removed $PLIST"
  else
    warn "No plist at $PLIST"
  fi
}

if [ "$UNINSTALL" = "1" ]; then
  uninstall
  exit 0
fi

if [ "${#CAMERAS[@]}" -eq 0 ]; then
  die "at least one --camera 'NAME=rtsp://...' is required"
fi

if [ -z "$PYTHON" ]; then
  PYTHON="$(command -v python3 || true)"
fi
[ -n "$PYTHON" ] || die "python3 not found. Install it (brew install python) or pass --python PATH."
"$PYTHON" -c 'import sys; assert sys.version_info >= (3, 8)' 2>/dev/null || die "Python 3.8+ required at $PYTHON"
[ -f "$HERE/record-schedule.py" ] || die "record-schedule.py not found next to this script"
[ -f "$HERE/record-rtsp.sh" ] || die "record-rtsp.sh not found next to this script"
command -v ffmpeg >/dev/null 2>&1 || warn "ffmpeg not found on PATH. Install it with: brew install ffmpeg"
[ -d "$(dirname "$OUT")" ] || warn "Parent of --out does not exist yet: $(dirname "$OUT")"

args=("$PYTHON" "$HERE/record-schedule.py")
for camera in "${CAMERAS[@]}"; do
  args+=(--camera "$camera")
done
args+=(--out "$OUT" --days "$DAYS" --start "$START" --end "$END"
       --segment-min "$SEGMENT_MIN" --keep-days "$KEEP_DAYS" --format "$FORMAT")

mkdir -p "$HOME/Library/LaunchAgents" "$HOME/Library/Logs"
TMP="$(mktemp "${TMPDIR:-/tmp}/osbcam-plist.XXXXXX")"
{
  echo '<?xml version="1.0" encoding="UTF-8"?>'
  echo '<!DOCTYPE plist PUBLIC "-//Apple//DTD PLIST 1.0//EN" "http://www.apple.com/DTDs/PropertyList-1.0.dtd">'
  echo '<plist version="1.0">'
  echo '<dict>'
  echo '  <key>Label</key>'
  printf '  <string>%s</string>\n' "$(xml_escape "$LABEL")"
  echo '  <key>ProgramArguments</key>'
  echo '  <array>'
  for arg in "${args[@]}"; do
    printf '    <string>%s</string>\n' "$(xml_escape "$arg")"
  done
  echo '  </array>'
  echo '  <key>WorkingDirectory</key>'
  printf '  <string>%s</string>\n' "$(xml_escape "$HERE")"
  echo '  <key>EnvironmentVariables</key>'
  echo '  <dict>'
  echo '    <key>PATH</key>'
  echo '    <string>/opt/homebrew/bin:/usr/local/bin:/usr/bin:/bin:/usr/sbin:/sbin</string>'
  echo '  </dict>'
  echo '  <key>RunAtLoad</key><true/>'
  echo '  <key>KeepAlive</key><true/>'
  echo '  <key>ProcessType</key><string>Background</string>'
  echo '  <key>ThrottleInterval</key><integer>10</integer>'
  echo '  <key>StandardOutPath</key>'
  printf '  <string>%s</string>\n' "$(xml_escape "$LOG")"
  echo '  <key>StandardErrorPath</key>'
  printf '  <string>%s</string>\n' "$(xml_escape "$LOG")"
  echo '</dict>'
  echo '</plist>'
} > "$TMP"

if [ "$DRY_RUN" = "1" ]; then
  cat "$TMP"
  rm -f "$TMP"
  exit 0
fi

plutil -lint "$TMP" >/dev/null || die "generated plist is invalid"
mv "$TMP" "$PLIST"
chmod 600 "$PLIST"
say "Installed $PLIST"
say "Schedule: $DAYS $START → $END · cameras: ${#CAMERAS[@]} · output: $OUT"

launchctl bootout "gui/$(id -u)/$LABEL" 2>/dev/null || true
launchctl unload -w "$PLIST" 2>/dev/null || true
if ! launchctl bootstrap "gui/$(id -u)" "$PLIST" 2>/dev/null; then
  launchctl load -w "$PLIST" 2>/dev/null || warn "Could not load the plist automatically; load it with launchctl."
fi
sleep 1
if launchctl print "gui/$(id -u)/$LABEL" >/dev/null 2>&1 || launchctl list 2>/dev/null | grep -q "$LABEL"; then
  say "Scheduler loaded"
else
  warn "Scheduler not visible in launchctl; check: launchctl print gui/$(id -u)/$LABEL"
fi

cat <<EOF

Logs
  tail -f "$LOG"
  tail -f "$OUT/.recorder/schedule.log"

Notes
  * The Mac must be ON and awake at the start time. In System Settings →
    Energy/Battery, enable "Prevent automatic sleeping when the display is off"
    and "Start up automatically after a power failure". While recording, the
    scheduler runs `caffeinate` to keep the Mac awake.
  * If the Mac sleeps before $START, it will not wake by itself. Either leave it
    on AC with sleep disabled, or (advanced) schedule a wake with:
        sudo pmset repeat wakeorpoweron FS 19:25:00
  * Camera credentials are stored in the launchd plist (chmod 600 recommended):
        chmod 600 "$PLIST"
  * Uninstall with: $HERE/install-record-schedule.sh --uninstall
EOF
