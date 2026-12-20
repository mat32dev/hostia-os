"""Motion detection helpers.

Two engines exist:

* **on the phone** -- the node page compares downscaled frames in JavaScript and
  posts a motion score.  No dependencies, no hub CPU cost.
* **in the hub** -- for cameras pulled from MJPEG/RTSP apps.  Needs Pillow; if it
  is missing the hub simply reports motion scores as unavailable.
"""

from __future__ import annotations

import io

try:  # Pillow is optional -- the hub must start without it.
    from PIL import Image, ImageChops

    PIL_AVAILABLE = True
except Exception:  # noqa: BLE001 - any import problem means "not available"
    Image = None  # type: ignore[assignment]
    ImageChops = None  # type: ignore[assignment]
    PIL_AVAILABLE = False


class MotionDetector:
    """Frame-difference motion detector.

    Frames are decoded, downscaled to a tiny grayscale image and compared with
    the previous sample.  Pixel differences above ``pixel_threshold`` count as
    changed; the returned score is the fraction of changed pixels (0.0 - 1.0).
    """

    def __init__(
        self,
        size: tuple[int, int] = (64, 36),
        pixel_threshold: int = 22,
        min_score: float = 0.02,
        min_interval: float = 0.30,
    ):
        self.size = size
        self.pixel_threshold = pixel_threshold
        self.min_score = min_score
        self.min_interval = min_interval
        self._prev = None
        self._last_at = 0.0

    @property
    def available(self) -> bool:
        return PIL_AVAILABLE

    def feed(self, jpeg: bytes, now: float) -> float | None:
        """Return a motion score, or ``None`` when this frame was skipped."""
        if not PIL_AVAILABLE:
            return None
        if now - self._last_at < self.min_interval:
            return None
        self._last_at = now
        try:
            image = Image.open(io.BytesIO(jpeg)).convert("L")
            small = image.resize(self.size, Image.BILINEAR)
        except Exception:  # noqa: BLE001 - truncated frames are normal
            return None
        previous = self._prev
        self._prev = small
        if previous is None:
            return 0.0
        diff = ImageChops.difference(previous, small)
        histogram = diff.histogram()
        total = self.size[0] * self.size[1]
        changed = sum(histogram[self.pixel_threshold :])
        return changed / float(total) if total else 0.0

    def is_motion(self, score: float | None) -> bool:
        return score is not None and score >= self.min_score
