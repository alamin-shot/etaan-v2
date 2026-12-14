import { attachPhotoTouch } from "./photo-touch";
import type { PhotoZoom } from "@/types/dom/zoom";

const AFTER_TOUCH_MS = 700; // browsers send a "click" after a tap; that one is not a mouse click

// Mouse: click zooms in at that spot and out again; a zoomed photo follows the pointer.
// Touch: photo-touch.ts. Returns a cleanup function.
export function attachPhotoGestures(track: HTMLElement, zoom: PhotoZoom) {
  const controller = new AbortController();
  const { signal } = controller;
  let lastTouch = -Infinity;
  const fromTouch = () => performance.now() - lastTouch < AFTER_TOUCH_MS;

  track.addEventListener(
    "touchend",
    () => {
      lastTouch = performance.now();
    },
    { signal },
  );
  track.addEventListener(
    "click",
    (event) => {
      if (fromTouch() || !(event.target instanceof HTMLImageElement)) return;
      zoom.toggle({ x: event.clientX, y: event.clientY });
    },
    { signal },
  );
  track.addEventListener(
    "mousemove",
    (event) => {
      if (fromTouch() || zoom.get().scale === 1) return;
      const box = track.getBoundingClientRect();
      const { scale } = zoom.get();
      // Pointer at an edge of the screen = that edge of the photo (moveTo keeps it inside).
      const follow = (position: number, start: number, size: number) =>
        -(position - start - size / 2) * (scale - 1);
      zoom.moveTo(
        follow(event.clientX, box.left, box.width),
        follow(event.clientY, box.top, box.height),
      );
    },
    { signal },
  );
  attachPhotoTouch(track, zoom, signal);
  return () => controller.abort();
}
