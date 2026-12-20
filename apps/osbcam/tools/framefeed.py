"""Shared helper: a synthetic camera feed for the simulator tools.

Uses ``ffmpeg``'s lavfi test pattern when available (moving content, so motion
detection actually has something to detect) and falls back to the bundled
static JPEG otherwise.
"""

from __future__ import annotations

import queue
import shutil
import subprocess
import threading
from pathlib import Path

SAMPLE = Path(__file__).with_name("sample-frame.jpg")


class TestPattern(threading.Thread):
    def __init__(self, fps: float = 10.0, size: str = "640x360", source: str = "testsrc2"):
        super().__init__(name="test-pattern", daemon=True)
        self.fps = max(1.0, float(fps))
        self.size = size
        self.source = source
        self._queue: queue.Queue = queue.Queue(maxsize=3)
        self._latest: bytes | None = None
        self._stop = threading.Event()
        self.mode = "starting"

    def run(self) -> None:
        if shutil.which("ffmpeg"):
            try:
                self._run_ffmpeg()
                return
            except Exception:  # noqa: BLE001 - fall back to a static frame
                pass
        self._run_static()

    def _run_ffmpeg(self) -> None:
        cmd = [
            "ffmpeg", "-hide_banner", "-loglevel", "error",
            "-re", "-f", "lavfi", "-i", f"{self.source}=size={self.size}:rate={int(self.fps)}",
            "-f", "mjpeg", "-q:v", "6", "pipe:1",
        ]
        proc = subprocess.Popen(cmd, stdout=subprocess.PIPE, stderr=subprocess.DEVNULL)
        self.mode = "ffmpeg:" + self.source
        from osbcam.mjpeg import iter_jpegs  # local import: tools are standalone

        try:
            for frame in iter_jpegs(proc.stdout):
                if self._stop.is_set():
                    break
                self._push(frame)
        finally:
            proc.kill()
            try:
                proc.wait(timeout=3)
            except Exception:
                pass
        if self._stop.is_set():
            return
        self._run_static()

    def _run_static(self) -> None:
        self.mode = "static"
        if not SAMPLE.exists():
            return
        data = SAMPLE.read_bytes()
        self._push(data)
        while not self._stop.wait(1.0 / self.fps):
            self._push(data)

    def _push(self, frame: bytes) -> None:
        self._latest = frame
        try:
            self._queue.put_nowait(frame)
        except queue.Full:
            try:
                self._queue.get_nowait()
            except queue.Empty:
                pass
            try:
                self._queue.put_nowait(frame)
            except queue.Full:
                pass

    def latest(self) -> bytes | None:
        return self._latest

    def next_frame(self, timeout: float = 2.0) -> bytes | None:
        try:
            return self._queue.get(timeout=timeout)
        except queue.Empty:
            return self._latest

    def stop(self) -> None:
        self._stop.set()
