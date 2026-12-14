import type { Point, Size2d, Zoom } from "@/types/dom/zoom";

export const MAX_ZOOM = 4;
export const TAP_ZOOM = 2.5;
export const NO_ZOOM: Zoom = { scale: 1, x: 0, y: 0 };

const clamp = (value: number, limit: number) =>
  Math.min(Math.max(value, -limit), limit) || 0;

// Keeps the photo covering the screen: an edge can be reached but not dragged past.
export function clampZoom(zoom: Zoom, photo: Size2d, screen: Size2d): Zoom {
  const limit = (size: number, view: number) =>
    Math.max(0, (size * zoom.scale - view) / 2);
  return {
    scale: zoom.scale,
    x: clamp(zoom.x, limit(photo.width, screen.width)),
    y: clamp(zoom.y, limit(photo.height, screen.height)),
  };
}

// New scale with the spot under `at` (measured from the screen's middle) staying where it is.
export function zoomAround(zoom: Zoom, scale: number, at: Point): Zoom {
  const next = Math.min(Math.max(scale, 1), MAX_ZOOM);
  const ratio = next / zoom.scale;
  return {
    scale: next,
    x: at.x - (at.x - zoom.x) * ratio,
    y: at.y - (at.y - zoom.y) * ratio,
  };
}
