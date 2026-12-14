export type Zoom = { scale: number; x: number; y: number };

export type Point = { x: number; y: number };

export type Size2d = { width: number; height: number };

export type PhotoZoom = {
  get: () => Zoom;
  /** Zoom in or out around a screen point (default: the middle). */
  toggle: (at?: Point) => void;
  /** Set the scale around a screen point, without animation (pinch). */
  scaleTo: (scale: number, at: Point) => void;
  /** Move the zoomed photo to an offset, kept inside its edges. */
  moveTo: (x: number, y: number) => void;
  reset: () => void;
};
