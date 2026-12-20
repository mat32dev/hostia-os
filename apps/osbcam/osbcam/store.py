"""Persistence for OSB Cam: config, camera list, events, storage accounting."""

from __future__ import annotations

import json
import os
import re
import secrets
import shutil
import sys
import threading
import time
from collections import deque
from pathlib import Path

APP_VERSION = "1.0.0"

DEFAULT_CONFIG = {
    "name": "OSB Cam Hub",
    "token": "",  # filled in on first run
    "port": 8099,
    "recording": {
        "retention_days": 7,
        "auto_record": False,
        "auto_record_events": True,  # save a short clip on motion
        "directory": "",  # optional external/network folder for recordings
    },
    "motion": {
        "enabled": True,
        "cooldown_s": 20,
        "min_score": 0.02,
        "hub_side": True,
    },
    "notify": {"webhook": "", "ntfy_topic": ""},
    "defaults": {"fps": 10, "quality": 0.6, "width": 640},
}

ID_RE = re.compile(r"^[A-Za-z0-9_-]{4,64}$")
EVENT_RE = re.compile(r"^[A-Za-z0-9_.-]{1,120}$")


def now() -> float:
    return time.time()


def iso(ts: float | None) -> str:
    if not ts:
        return ""
    return time.strftime("%Y-%m-%dT%H:%M:%S", time.localtime(ts))


def safe_name(value: str, fallback: str = "camera") -> str:
    cleaned = re.sub(r"[^A-Za-z0-9._-]+", "-", (value or "").strip()).strip("-.")
    return cleaned[:48] or fallback


def merge_config(base: dict, incoming: dict) -> dict:
    """Deep-merge user config over defaults (never share nested dicts)."""
    result = json.loads(json.dumps(base))
    for key, value in (incoming or {}).items():
        if isinstance(value, dict) and isinstance(result.get(key), dict):
            result[key] = merge_config(result[key], value)
        else:
            result[key] = value
    return result


class Store:
    def __init__(self, data_dir: Path):
        self.dir = Path(data_dir).expanduser().resolve()
        self.dir.mkdir(parents=True, exist_ok=True)
        self.config_path = self.dir / "config.json"
        self.cameras_path = self.dir / "cameras.json"
        self.events_path = self.dir / "events.jsonl"
        self._lock = threading.RLock()
        self._events: deque[dict] = deque(maxlen=400)
        self._storage_cache: tuple[float, dict] | None = None
        self.config = self._load_config()

        self.events_dir = self.dir / "events"
        self.snapshots_dir = self.dir / "snapshots"
        configured = str(self.config.get("recording", {}).get("directory") or "").strip()
        self.recordings_dir = Path(configured).expanduser() if configured else self.dir / "recordings"
        try:
            self.recordings_dir = self.recordings_dir.resolve()
            self.recordings_dir.mkdir(parents=True, exist_ok=True)
        except OSError as exc:
            print(f"[osbcam] cannot use recording directory {self.recordings_dir}: {exc}", file=sys.stderr)
            print("[osbcam] falling back to data/recordings", file=sys.stderr)
            self.recordings_dir = self.dir / "recordings"
        for folder in (self.events_dir, self.recordings_dir, self.snapshots_dir):
            folder.mkdir(parents=True, exist_ok=True)
        self._load_events()

    # -- config ------------------------------------------------------------
    def _load_config(self) -> dict:
        stored: dict = {}
        if self.config_path.exists():
            try:
                stored = json.loads(self.config_path.read_text("utf-8"))
            except (OSError, ValueError):
                stored = {}
        config = merge_config(DEFAULT_CONFIG, stored)
        if not config.get("token"):
            config["token"] = secrets.token_urlsafe(12)
        self.save_config(config)
        return config

    def save_config(self, config: dict | None = None) -> None:
        with self._lock:
            if config is not None:
                self.config = config
            tmp = self.config_path.with_suffix(".tmp")
            tmp.write_text(json.dumps(self.config, indent=2), "utf-8")
            os.replace(tmp, self.config_path)

    # -- cameras -----------------------------------------------------------
    def load_cameras(self) -> list[dict]:
        if not self.cameras_path.exists():
            return []
        try:
            data = json.loads(self.cameras_path.read_text("utf-8"))
        except (OSError, ValueError):
            return []
        return [cam for cam in data if isinstance(cam, dict) and ID_RE.match(str(cam.get("id", "")))]

    def save_cameras(self, cameras: list[dict]) -> None:
        with self._lock:
            tmp = self.cameras_path.with_suffix(".tmp")
            tmp.write_text(json.dumps(cameras, indent=2), "utf-8")
            os.replace(tmp, self.cameras_path)

    # -- events ------------------------------------------------------------
    def _load_events(self) -> None:
        if not self.events_path.exists():
            return
        try:
            lines = self.events_path.read_text("utf-8").splitlines()[-400:]
        except OSError:
            return
        for line in lines:
            try:
                event = json.loads(line)
            except ValueError:
                continue
            if isinstance(event, dict) and self.thumb_path(event.get("id", "")):
                self._events.append(event)

    def add_event(
        self,
        cam_id: str,
        cam_name: str,
        score: float,
        jpeg: bytes | None,
    ) -> dict:
        ts = now()
        event_id = time.strftime("%Y%m%d-%H%M%S", time.localtime(ts)) + "-" + secrets.token_hex(3)
        thumb = ""
        if jpeg:
            path = self.events_dir / f"{event_id}.jpg"
            try:
                path.write_bytes(jpeg)
                thumb = event_id
            except OSError:
                thumb = ""
        event = {
            "id": event_id,
            "cam": cam_id,
            "name": cam_name,
            "ts": ts,
            "iso": iso(ts),
            "score": round(float(score), 4),
            "thumb": thumb,
        }
        with self._lock:
            self._events.appendleft(event)
            try:
                with self.events_path.open("a", encoding="utf-8") as handle:
                    handle.write(json.dumps(event) + "\n")
            except OSError:
                pass
        return event

    def recent_events(self, limit: int = 40) -> list[dict]:
        with self._lock:
            return list(self._events)[:limit]

    def clear_events(self) -> None:
        with self._lock:
            self._events.clear()
            try:
                self.events_path.unlink()
            except OSError:
                pass
            for path in self.events_dir.glob("*.jpg"):
                try:
                    path.unlink()
                except OSError:
                    pass

    def thumb_path(self, event_id: str) -> Path | None:
        if not EVENT_RE.match(event_id or ""):
            return None
        path = self.events_dir / f"{event_id}.jpg"
        return path if path.exists() else None

    # -- storage -----------------------------------------------------------
    def dir_usage(self, path: Path) -> int:
        total = 0
        try:
            for entry in path.rglob("*"):
                if entry.is_file():
                    try:
                        total += entry.stat().st_size
                    except OSError:
                        pass
        except OSError:
            pass
        return total

    def storage(self) -> dict:
        # Walking recording folders can be slow once they fill up, and the
        # dashboard polls every 2.5s: cache for a few seconds.
        cached = self._storage_cache
        if cached and now() - cached[0] < 6.0:
            return cached[1]
        usage = {
            "recordings_bytes": self.dir_usage(self.recordings_dir),
            "events_bytes": self.dir_usage(self.events_dir),
            "snapshots_bytes": self.dir_usage(self.snapshots_dir),
        }
        try:
            free = shutil.disk_usage(str(self.dir)).free
        except OSError:
            free = 0
        usage["free_bytes"] = free
        usage["data_dir"] = str(self.dir)
        self._storage_cache = (now(), usage)
        return usage

    def save_snapshot(self, cam_id: str, cam_name: str, jpeg: bytes) -> str | None:
        ts = time.strftime("%Y%m%d-%H%M%S", time.localtime())
        name = f"{ts}-{safe_name(cam_name)}-{safe_name(cam_id, 'cam')}.jpg"
        try:
            (self.snapshots_dir / name).write_bytes(jpeg)
            return name
        except OSError:
            return None

    def cleanup(self, retention_days: float, keep_free_bytes: int = 1 * 1024**3) -> dict:
        """Delete old recordings/events.  Returns counts of removed files."""
        cutoff = now() - max(0.0, retention_days) * 86400
        removed_recordings = 0
        removed_events = 0
        for folder, counter in (
            (self.recordings_dir, "recordings"),
            (self.events_dir, "events"),
            (self.snapshots_dir, "snapshots"),
        ):
            for path in folder.rglob("*"):
                if not path.is_file():
                    continue
                try:
                    if path.stat().st_mtime < cutoff:
                        path.unlink()
                        if counter == "recordings":
                            removed_recordings += 1
                        elif counter == "events":
                            removed_events += 1
                except OSError:
                    pass
        # Remove empty recording folders.
        for path in sorted(self.recordings_dir.glob("*"), reverse=True):
            if path.is_dir() and not any(path.iterdir()):
                try:
                    path.rmdir()
                except OSError:
                    pass
        # Free-space guard: drop the oldest recordings until above the floor.
        if keep_free_bytes:
            try:
                free = shutil.disk_usage(str(self.dir)).free
            except OSError:
                free = keep_free_bytes
            if free < keep_free_bytes:
                files = sorted(
                    (p for p in self.recordings_dir.rglob("*") if p.is_file()),
                    key=lambda p: p.stat().st_mtime,
                )
                for path in files:
                    if free >= keep_free_bytes:
                        break
                    try:
                        size = path.stat().st_size
                        path.unlink()
                        free += size
                        removed_recordings += 1
                    except OSError:
                        pass
        return {"recordings": removed_recordings, "events": removed_events}
