import { clampZoom, NO_ZOOM, TAP_ZOOM, zoomAround } from "./zoom-math";
import type { PhotoZoom, Point, Zoom } from "@/types/dom/zoom";

// Zoom state of the photo in view inside a full-screen swipe track. Written as CSS variables on the
// image (lightbox.css), so moving it never re-renders React.
export function createPhotoZoom(
  track: HTMLElement,
  onZoomed: (zoomed: boolean) => void,
): PhotoZoom {
  let zoom = NO_ZOOM;
  let photo: HTMLImageElement | null = null;

  const current = () => {
    const slide = Math.round(track.scrollLeft / (track.clientWidth || 1));
    return track.children[slide]?.querySelector("img") ?? null;
  };
  const centred = ({ x, y }: Point) => {
    const box = track.getBoundingClientRect();
    return { x: x - box.left - box.width / 2, y: y - box.top - box.height / 2 };
  };
  const apply = (next: Zoom, instant: boolean) => {
    if (zoom.scale === 1) photo = current();
    if (!photo) return;
    zoom = clampZoom(
      next,
      { width: photo.offsetWidth, height: photo.offsetHeight },
      { width: track.clientWidth, height: track.clientHeight },
    );
    photo.toggleAttribute("data-instant", instant);
    photo.style.setProperty("--zoom", String(zoom.scale));
    photo.style.setProperty("--zoom-x", `${zoom.x}px`);
    photo.style.setProperty("--zoom-y", `${zoom.y}px`);
    onZoomed(zoom.scale > 1);
  };
  const reset = () => apply(NO_ZOOM, false);

  return {
    get: () => zoom,
    reset,
    toggle: (at) =>
      zoom.scale > 1
        ? reset()
        : apply(
            zoomAround(zoom, TAP_ZOOM, at ? centred(at) : { x: 0, y: 0 }),
            false,
          ),
    scaleTo: (scale, at) => apply(zoomAround(zoom, scale, centred(at)), true),
    moveTo: (x, y) => apply({ ...zoom, x, y }, true),
  };
}
