import type { PhotoZoom, Point } from "@/types/dom/zoom";

const DOUBLE_TAP_MS = 300;
const TAP_SLOP = 24; // px a tap may move, and two taps may be apart
const SNAP_BACK = 1.1; // a pinch that ends almost at 1× goes back to 1×

const pointOf = (touch: Touch): Point => ({
  x: touch.clientX,
  y: touch.clientY,
});
const gap = (a: Point, b: Point) => Math.hypot(a.x - b.x, a.y - b.y);

// Two fingers pinch, double tap zooms, one finger moves a zoomed photo. An unzoomed photo leaves one
// finger to the browser: the native swipe between photos.
export function attachPhotoTouch(
  track: HTMLElement,
  zoom: PhotoZoom,
  signal: AbortSignal,
) {
  let pinch: { gap: number; scale: number } | null = null;
  let drag: { from: Point; x: number; y: number } | null = null;
  let tap: { at: Point; time: number } | null = null;
  let down: Point | null = null;

  const onStart = (event: TouchEvent) => {
    const [first, second] = event.touches;
    if (!first) return;
    down = second ? null : pointOf(first);
    pinch = second
      ? {
          gap: gap(pointOf(first), pointOf(second)),
          scale: zoom.get().scale,
        }
      : null;
    const { scale, x, y } = zoom.get();
    drag = !second && scale > 1 ? { from: pointOf(first), x, y } : null;
  };
  const onMove = (event: TouchEvent) => {
    const [first, second] = event.touches;
    if (!first) return;
    const a = pointOf(first);
    if (down && gap(a, down) > TAP_SLOP) down = null;
    if (!(pinch && second) && !drag) return;
    if (event.cancelable) event.preventDefault();
    if (pinch && second) {
      const b = pointOf(second);
      const middle = { x: (a.x + b.x) / 2, y: (a.y + b.y) / 2 };
      zoom.scaleTo((pinch.scale * gap(a, b)) / (pinch.gap || 1), middle);
    } else if (drag) {
      zoom.moveTo(drag.x + a.x - drag.from.x, drag.y + a.y - drag.from.y);
    }
  };
  const onEnd = (event: TouchEvent) => {
    if (pinch && zoom.get().scale < SNAP_BACK) zoom.reset();
    const now = performance.now();
    const double =
      down && tap && now - tap.time < DOUBLE_TAP_MS && gap(down, tap.at);
    if (down && typeof double === "number" && double < TAP_SLOP) {
      if (event.cancelable) event.preventDefault();
      zoom.toggle(down);
      tap = null;
    } else tap = down ? { at: down, time: now } : null;
    pinch = null;
    drag = null;
    down = null;
  };

  track.addEventListener("touchstart", onStart, { passive: true, signal });
  track.addEventListener("touchmove", onMove, { passive: false, signal });
  track.addEventListener("touchend", onEnd, { signal });
  track.addEventListener("touchcancel", onEnd, { signal });
}
