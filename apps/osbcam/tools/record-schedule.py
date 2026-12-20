#!/usr/bin/env python3
"""Run the RTSP recorder only inside weekly windows.

Example: Fridays and Saturdays, 19:30 → 02:00 (crossing midnight):

    python3 tools/record-schedule.py \
      --camera "Camara 1=rtsp://admin:CLAVE@192.168.0.11:554/LowResolutionVideo" \
      --out /Volumes/CCTV/osbcam \
      --days fri,sat --start 19:30 --end 02:00

It runs in the foreground (launchd/systemd keeps it alive), checks the clock
every 20 s, starts `record-rtsp.sh` inside the window and stops it outside.
A sleep/wake cycle is handled on wake.  `caffeinate` keeps the Mac awake while
recording (macOS).

    python3 tools/record-schedule.py --check --days fri,sat --start 19:30 --end 02:00
    python3 tools/record-schedule.py --stop --out /Volumes/CCTV/osbcam
"""

from __future__ import annotations

import argparse
import datetime as dt
import os
import shutil
import signal
import subprocess
import sys
import time
from pathlib import Path

DAY_NAMES = ["mon", "tue", "wed", "thu", "fri", "sat", "sun"]
DAY_INDEX = {name: index for index, name in enumerate(DAY_NAMES)}
DAY_LABELS = {
    0: "Monday", 1: "Tuesday", 2: "Wednesday", 3: "Thursday",
    4: "Friday", 5: "Saturday", 6: "Sunday",
}


def parse_hhmm(value: str) -> dt.time:
    try:
        hour, minute = value.split(":")
        return dt.time(int(hour), int(minute))
    except Exception as exc:  # noqa: BLE001
        raise argparse.ArgumentTypeError(f"invalid time {value!r}, use HH:MM") from exc


def parse_days(value: str) -> list[int]:
    days = []
    for part in value.split(","):
        key = part.strip().lower()
        key = key[:3] if len(key) >= 3 else key
        if key not in DAY_INDEX:
            raise argparse.ArgumentTypeError(f"invalid day {part!r} (use mon,tue,…)")
        days.append(DAY_INDEX[key])
    return sorted(set(days))


def parse_camera(value: str) -> tuple[str, str]:
    if "=" in value:
        name, url = value.split("=", 1)
    else:
        name, url = "", value
    return name.strip() or "Camera", url.strip()


def in_window(now: dt.datetime, days: list[int], start: dt.time, end: dt.time) -> bool:
    """True when ``now`` is inside a window that starts on one of ``days``.

    An end time earlier than the start means the window crosses midnight.
    """
    if end > start:
        return now.weekday() in days and start <= now.time() < end
    for day in days:
        if now.weekday() == day and now.time() >= start:
            return True
        if now.weekday() == (day + 1) % 7 and now.time() < end:
            return True
    return False


def next_start(now: dt.datetime, days: list[int], start: dt.time) -> dt.datetime | None:
    for offset in range(0, 9):
        candidate_day = now.date() + dt.timedelta(days=offset)
        if candidate_day.weekday() in days:
            candidate = dt.datetime.combine(candidate_day, start)
            if candidate > now:
                return candidate
    return None


def describe_window(days: list[int], start: dt.time, end: dt.time) -> str:
    names = ", ".join(DAY_LABELS[d] for d in days)
    end_day = "next day" if end <= start else "same day"
    return f"{names} {start:%H:%M} → {end:%H:%M} ({end_day})"


class Scheduler:
    def __init__(self, args):
        self.args = args
        self.out = Path(args.out).expanduser().resolve()
        self.log_dir = self.out / ".recorder"
        self.log_path = self.log_dir / "schedule.log"
        self.pid_path = self.log_dir / "schedule.pid"
        self.recorder = Path(args.recorder).expanduser().resolve()
        self.process: subprocess.Popen | None = None
        self.caffeinate: subprocess.Popen | None = None
        self.stopping = False
        self.log_handle = None
        self.last_outside_log = 0.0

    # -- logging -----------------------------------------------------------
    def log(self, message: str) -> None:
        line = f"[{dt.datetime.now():%Y-%m-%d %H:%M:%S}] {message}"
        print(line, flush=True)
        try:
            self.log_dir.mkdir(parents=True, exist_ok=True)
            if self.log_handle is None:
                self.log_handle = open(self.log_path, "a", encoding="utf-8")
            self.log_handle.write(line + "\n")
            self.log_handle.flush()
        except OSError:
            pass

    # -- child control -----------------------------------------------------
    def command(self) -> list[str]:
        args = self.args
        cmd = [
            "/bin/bash", str(self.recorder),
            "--out", str(self.out),
            "--segment-min", str(args.segment_min),
            "--keep-days", str(args.keep_days),
            "--format", args.format,
        ]
        for name, url in args.cameras:
            cmd.extend(["--camera", f"{name}={url}"])
        return cmd

    def start(self) -> None:
        if self.process is not None and self.process.poll() is None:
            return
        if not self.recorder.is_file():
            self.log(f"recorder script not found: {self.recorder}")
            return
        self.out.mkdir(parents=True, exist_ok=True)
        self.log("window active: starting recorder")
        try:
            self.log_handle = open(self.log_path, "a", encoding="utf-8")
        except OSError:
            self.log_handle = subprocess.DEVNULL
        self.process = subprocess.Popen(
            self.command(),
            stdout=self.log_handle,
            stderr=subprocess.STDOUT,
            start_new_session=True,
        )
        if self.args.caffeinate and shutil.which("caffeinate"):
            try:
                self.caffeinate = subprocess.Popen(
                    ["caffeinate", "-ims"],
                    stdout=subprocess.DEVNULL,
                    stderr=subprocess.DEVNULL,
                )
            except OSError:
                self.caffeinate = None
        self.log(f"recorder pid {self.process.pid}")

    def stop(self, reason: str = "window ended") -> None:
        if self.caffeinate is not None:
            try:
                self.caffeinate.terminate()
            except OSError:
                pass
            self.caffeinate = None
        if self.process is None:
            return
        if self.process.poll() is None:
            self.log(f"{reason}: stopping recorder pid {self.process.pid}")
            try:
                os.killpg(self.process.pid, signal.SIGTERM)
            except OSError:
                try:
                    self.process.terminate()
                except OSError:
                    pass
            try:
                self.process.wait(timeout=20)
            except subprocess.TimeoutExpired:
                self.log("recorder did not stop, killing it")
                try:
                    os.killpg(self.process.pid, signal.SIGKILL)
                except OSError:
                    pass
        self.process = None
        # Clean any leftover camera loops from record-rtsp.sh.
        try:
            subprocess.run(
                ["/bin/bash", str(self.recorder), "--stop", "--out", str(self.out)],
                stdout=subprocess.DEVNULL,
                stderr=subprocess.DEVNULL,
                timeout=20,
            )
        except Exception:  # noqa: BLE001
            pass

    # -- lifecycle ---------------------------------------------------------
    def write_pid(self) -> bool:
        self.log_dir.mkdir(parents=True, exist_ok=True)
        if self.pid_path.exists():
            try:
                old = int(self.pid_path.read_text().strip())
            except ValueError:
                old = 0
            if old and old != os.getpid():
                try:
                    os.kill(old, 0)
                    return False
                except OSError:
                    pass
        self.pid_path.write_text(str(os.getpid()))
        return True

    def remove_pid(self) -> None:
        try:
            self.pid_path.unlink()
        except OSError:
            pass

    def run(self) -> int:
        if not self.write_pid():
            self.log("another scheduler is already running")
            return 1
        signal.signal(signal.SIGTERM, self._signal)
        signal.signal(signal.SIGINT, self._signal)
        args = self.args
        self.log(f"schedule: {describe_window(args.days, args.start, args.end)}; output {self.out}")
        if self.recorder.is_file():
            try:
                subprocess.run(
                    ["/bin/bash", str(self.recorder), "--stop", "--out", str(self.out)],
                    stdout=subprocess.DEVNULL, stderr=subprocess.DEVNULL, timeout=20,
                )
            except Exception:  # noqa: BLE001
                pass
        try:
            while not self.stopping:
                now = dt.datetime.now()
                active = args.force or in_window(now, args.days, args.start, args.end)
                if active and (self.process is None or self.process.poll() is not None):
                    if self.process is not None and self.process.poll() is not None:
                        self.log(f"recorder exited with code {self.process.returncode}; restarting")
                        self.process = None
                    self.start()
                elif not active and self.process is not None:
                    self.stop("outside the schedule")
                if not active and self.process is None and time.time() - self.last_outside_log > 1800:
                    self.last_outside_log = time.time()
                    nxt = next_start(now, args.days, args.start)
                    if nxt:
                        self.log(f"outside window; next start {nxt:%Y-%m-%d %H:%M}")
                clock = dt.datetime.now()
                sleep_for = 20 - (clock.second % 20)
                for _ in range(sleep_for * 2):
                    if self.stopping:
                        break
                    time.sleep(0.5)
        finally:
            self.stop("scheduler stopping")
            self.remove_pid()
            self.log("scheduler stopped")
        return 0

    def _signal(self, signum, frame):  # noqa: ARG002
        self.stopping = True


def main(argv=None) -> int:
    parser = argparse.ArgumentParser(description="Record cameras only on selected days/times")
    parser.add_argument("--camera", action="append", default=[], metavar="NAME=URL",
                        help="camera to record (repeatable)")
    parser.add_argument("--out", default=str(Path.home() / "Movies" / "OSBCam"))
    parser.add_argument("--days", type=parse_days, default=parse_days("fri,sat"))
    parser.add_argument("--start", type=parse_hhmm, default=parse_hhmm("19:30"))
    parser.add_argument("--end", type=parse_hhmm, default=parse_hhmm("02:00"))
    parser.add_argument("--segment-min", type=int, default=60)
    parser.add_argument("--keep-days", type=int, default=14)
    parser.add_argument("--format", choices=("mp4", "mkv"), default="mp4")
    parser.add_argument("--recorder", default=str(Path(__file__).with_name("record-rtsp.sh")))
    parser.add_argument("--check", action="store_true", help="print the current/next window and exit")
    parser.add_argument("--at", help="with --check: evaluate this local time (YYYY-MM-DD HH:MM)")
    parser.add_argument("--stop", action="store_true", help="stop the scheduler running for --out")
    parser.add_argument("--force", action="store_true", help="record now (for testing)")
    parser.add_argument("--no-caffeinate", action="store_true", help="do not keep the Mac awake")
    args = parser.parse_args(argv)
    args.cameras = [parse_camera(c) for c in args.camera]
    args.caffeinate = not args.no_caffeinate
    args.out = str(Path(args.out).expanduser())

    if args.check:
        now = dt.datetime.now()
        if args.at:
            try:
                now = dt.datetime.strptime(args.at, "%Y-%m-%d %H:%M")
            except ValueError:
                print("--at must be 'YYYY-MM-DD HH:MM'", file=sys.stderr)
                return 2
        active = in_window(now, args.days, args.start, args.end)
        nxt = next_start(now, args.days, args.start)
        print(f"now        : {now:%Y-%m-%d %H:%M} ({DAY_LABELS[now.weekday()]})")
        print(f"window     : {describe_window(args.days, args.start, args.end)}")
        print(f"state      : {'ACTIVE (recording)' if active else 'outside the window'}")
        if nxt:
            print(f"next start : {nxt:%Y-%m-%d %H:%M} ({DAY_LABELS[nxt.weekday()]})")
        return 0

    if args.stop:
        pid_path = Path(args.out).expanduser() / ".recorder" / "schedule.pid"
        try:
            pid = int(pid_path.read_text().strip())
        except (OSError, ValueError):
            print("no scheduler pid file found")
            return 1
        try:
            os.kill(pid, signal.SIGTERM)
            print(f"stopping scheduler pid {pid}")
        except OSError as exc:
            print(f"cannot stop pid {pid}: {exc}")
            return 1
        time.sleep(1.5)
        try:
            subprocess.run(
                ["/bin/bash", str(Path(args.recorder).expanduser()), "--stop", "--out", str(Path(args.out).expanduser())],
                stdout=subprocess.DEVNULL, stderr=subprocess.DEVNULL, timeout=20,
            )
        except Exception:  # noqa: BLE001
            pass
        return 0

    if not args.cameras:
        parser.error("at least one --camera NAME=URL is required")

    scheduler = Scheduler(args)
    return scheduler.run()


if __name__ == "__main__":
    sys.exit(main())
