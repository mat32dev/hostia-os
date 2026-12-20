#!/usr/bin/env bash
# Record RTSP cameras continuously to MP4 on a Mac (or Linux).
#
# Uses ffmpeg stream copy: no re-encoding, low CPU, H.264/H.265 kept as-is.
# Files are split into hourly (configurable) MP4 segments with retention and a
# free-space guard.
#
#   ./tools/record-rtsp.sh \
#     --camera "Salon=rtsp://admin:clave@192.168.0.11:554/LowResolutionVideo" \
#     --camera "Almacen=rtsp://admin:clave@192.168.0.12:554/LowResolutionVideo" \
#     --out /Volumes/CCTV/osbcam --segment-min 60 --keep-days 14
#
#   ./tools/record-rtsp.sh --stop --out /Volumes/CCTV/osbcam
#   ./tools/record-rtsp.sh --cleanup-only --out /Volumes/CCTV/osbcam --keep-days 14
#
# For 24/7 use, run it from launchd/systemd or `nohup ... &`.

set -euo pipefail

FFMPEG="${FFMPEG:-ffmpeg}"
OUT="${OSB_RECORDINGS:-$HOME/Movies/OSBCam}"
SEGMENT_MIN=60
FORMAT="mp4"
KEEP_DAYS=14
MIN_FREE_GB=5
RETRY=5
DRY_RUN=0
STOP=0
CLEANUP_ONLY=0
STATUS=0
declare -a CAM_NAMES=() CAM_URLS=()

usage() {
  cat <<'EOF'
Usage: record-rtsp.sh --camera "NAME=rtsp://..." [--camera ...] [options]

  --camera NAME=URL      Camera to record (repeatable; NAME can contain spaces)
  --out DIR              Output folder (default ~/Movies/OSBCam)
  --segment-min MIN      Length of each file in minutes (default 60)
  --format mp4|mkv       Container (default mp4; use mkv if QuickTime rejects the codec)
  --keep-days DAYS       Delete files older than DAYS (default 14)
  --min-free-gb GB       Delete oldest files when free space drops below GB (default 5)
  --retry SEC            Reconnect delay after a camera drops (default 5)
  --stop                 Stop the recorders started from this output folder
  --cleanup-only         Only apply retention/free-space cleanup, then exit
  --status               Show running recorders and disk usage
  --dry-run              Print the ffmpeg commands without running them
  -h, --help             This help

Examples:
  # one camera, 1-hour files, keep 2 weeks
  ./tools/record-rtsp.sh --camera "Camara 1=rtsp://admin:pass@192.168.0.11:554/LowResolutionVideo" \
    --out /Volumes/CCTV/osbcam --keep-days 14

  # stop it again
  ./tools/record-rtsp.sh --stop --out /Volumes/CCTV/osbcam

Storage: stream copy H.264 1080p is usually 1–3 GB per camera per hour.
A 1 TB disk holds roughly 2–4 weeks of one camera; use --keep-days accordingly.
EOF
}

say()  { printf '\033[1;32m==>\033[0m %s\n' "$*"; }
warn() { printf '\033[1;33m[!]\033[0m %s\n' "$*"; }
die()  { printf '\033[1;31m[x]\033[0m %s\n' "$*" >&2; exit 1; }

while [ $# -gt 0 ]; do
  case "$1" in
    --camera)
      value="${2:?}"
      if [[ "$value" == *"="* ]]; then
        CAM_NAMES+=("${value%%=*}")
        CAM_URLS+=("${value#*=}")
      else
        CAM_NAMES+=("Camera $(( ${#CAM_NAMES[@]} + 1 ))")
        CAM_URLS+=("$value")
      fi
      shift 2
      ;;
    --out) OUT="${2:?}"; shift 2 ;;
    --segment-min) SEGMENT_MIN="${2:?}"; shift 2 ;;
    --format) FORMAT="${2:?}"; shift 2 ;;
    --keep-days) KEEP_DAYS="${2:?}"; shift 2 ;;
    --min-free-gb) MIN_FREE_GB="${2:?}"; shift 2 ;;
    --retry) RETRY="${2:?}"; shift 2 ;;
    --stop) STOP=1; shift ;;
    --cleanup-only) CLEANUP_ONLY=1; shift ;;
    --status) STATUS=1; shift ;;
    --dry-run) DRY_RUN=1; shift ;;
    -h|--help) usage; exit 0 ;;
    *) die "unknown option: $1 (try --help)" 2 ;;
  esac
done

OUT="${OUT/#\~/$HOME}"
LOG_DIR="$OUT/.recorder"
case "$FORMAT" in
  mp4|mkv) ;;
  *) die "--format must be mp4 or mkv" 2 ;;
esac

command -v "$FFMPEG" >/dev/null 2>&1 || die "ffmpeg not found. Install it: brew install ffmpeg"

cleanup_recordings() {
  mkdir -p "$OUT"
  local minutes=$((KEEP_DAYS * 1440))
  if [ "$minutes" -gt 0 ]; then
    find "$OUT" -maxdepth 3 -type f \( -name '*.mp4' -o -name '*.mkv' \) -mmin +"$minutes" -print -delete 2>/dev/null | while IFS= read -r old; do
      echo "deleted old: $old"
    done
  fi
  local free_gb
  free_gb=$(( $(df -Pk "$OUT" | awk 'NR==2 {print $4}') / 1048576 ))
  while [ "$free_gb" -lt "$MIN_FREE_GB" ]; do
    local oldest
    oldest=$(find "$OUT" -maxdepth 3 -type f \( -name '*.mp4' -o -name '*.mkv' \) -print0 2>/dev/null \
      | xargs -0 ls -1t 2>/dev/null | tail -1) || true
    [ -n "$oldest" ] || break
    rm -f "$oldest"
    echo "deleted for free space: $oldest"
    free_gb=$(( $(df -Pk "$OUT" | awk 'NR==2 {print $4}') / 1048576 ))
  done
}

if [ "$STATUS" = "1" ]; then
  mkdir -p "$OUT"
  say "Recorders in $OUT"
  if compgen -G "$LOG_DIR/*.pid" >/dev/null; then
    for pidfile in "$LOG_DIR"/*.pid; do
      name=$(basename "$pidfile" .pid)
      pid=$(cat "$pidfile" 2>/dev/null || true)
      if [ -n "$pid" ] && kill -0 "$pid" 2>/dev/null; then
        echo "  $name: running (pid $pid)"
      else
        echo "  $name: stale (pid $pid)"
      fi
    done
  else
    echo "  none"
  fi
  echo "  files: $(find "$OUT" -maxdepth 3 -type f \( -name '*.mp4' -o -name '*.mkv' \) 2>/dev/null | wc -l | tr -d ' ')"
  df -h "$OUT" | tail -1
  exit 0
fi

if [ "$STOP" = "1" ]; then
  say "Stopping recorders in $OUT"
  if compgen -G "$LOG_DIR/*.pid" >/dev/null; then
    for pidfile in "$LOG_DIR"/*.pid; do
      pid=$(cat "$pidfile" 2>/dev/null || true)
      if [ -n "$pid" ] && kill -0 "$pid" 2>/dev/null; then
        kill "$pid" 2>/dev/null || true
        echo "  stopped $pid ($(basename "$pidfile" .pid))"
      fi
      rm -f "$pidfile"
    done
  else
    echo "  none found"
  fi
  exit 0
fi

if [ "$CLEANUP_ONLY" = "1" ]; then
  cleanup_recordings
  exit 0
fi

if [ "${#CAM_URLS[@]}" -eq 0 ]; then
  die "no cameras given. Use --camera 'NAME=rtsp://...' (see --help)"
fi

mkdir -p "$OUT" "$LOG_DIR"

for i in "${!CAM_URLS[@]}"; do
  name="${CAM_NAMES[$i]}"
  url="${CAM_URLS[$i]}"
  safe=$(printf '%s' "$name" | tr -cs 'A-Za-z0-9._-' '-')
  safe="${safe#-}"; safe="${safe%-}"
  [ -n "$safe" ] || safe="camera-$((i + 1))"
  if [ "$DRY_RUN" = "1" ]; then
    printf '%s\n' "ffmpeg -hide_banner -loglevel warning -rtsp_transport tcp -timeout 10000000 \\"
    printf '%s\n' "  -use_wallclock_as_timestamps 1 -i '$url' -map 0:v:0 -an -c:v copy \\"
    printf '%s\n' "  -f segment -segment_time $((SEGMENT_MIN * 60)) -reset_timestamps 1 -strftime 1 \\"
    printf '%s\n' "  -segment_format $FORMAT '$OUT/$safe-%Y%m%d-%H%M%S.$FORMAT'"
    continue
  fi
  (
    current_pid=""
    cleanup_recordings
    exec 3>>"$LOG_DIR/$safe.log"
    echo "[$(date '+%F %T')] recorder started for $name" >&3
    trap 'echo "[$(date "+%F %T")] stopping" >&3; [ -n "$current_pid" ] && kill "$current_pid" 2>/dev/null; rm -f "$LOG_DIR/$safe.pid"; exit 0' TERM INT
    while true; do
      cleanup_recordings >&3 2>&1
      echo "[$(date '+%F %T')] ffmpeg start" >&3
      "$FFMPEG" -hide_banner -loglevel warning -rtsp_transport tcp -timeout 10000000 \
        -use_wallclock_as_timestamps 1 -i "$url" -map 0:v:0 -an -c:v copy \
        -f segment -segment_time $((SEGMENT_MIN * 60)) -reset_timestamps 1 -strftime 1 \
        -segment_format "$FORMAT" "$OUT/$safe-%Y%m%d-%H%M%S.$FORMAT" >&3 2>&1 &
      current_pid=$!
      wait "$current_pid" || true
      current_pid=""
      echo "[$(date '+%F %T')] ffmpeg stopped, retrying in ${RETRY}s" >&3
      sleep "$RETRY"
    done
  ) &
  echo $! > "$LOG_DIR/$safe.pid"
  say "Recording '$name' → $OUT (pid $!)"
done

if [ "$DRY_RUN" = "0" ]; then
  ( while compgen -G "$LOG_DIR/*.pid" >/dev/null; do cleanup_recordings; sleep 60; done ) &
  CLEANUP_PID=$!
  trap 'kill "$CLEANUP_PID" 2>/dev/null; for f in "$LOG_DIR"/*.pid; do [ -f "$f" ] && kill "$(cat "$f")" 2>/dev/null; done; exit 0' TERM INT
  say "Running in foreground. Ctrl+C to stop, or run with --stop from another terminal."
  say "Logs: $LOG_DIR"
  wait
fi
