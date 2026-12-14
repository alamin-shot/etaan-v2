import { describe, expect, it } from "vitest";

import { cmToInch } from "@/lib/catalog/cm-to-inch";
import { clampZoom, MAX_ZOOM, NO_ZOOM, zoomAround } from "@/lib/dom/zoom-math";

describe("photo zoom maths (D-221)", () => {
  it("keeps the tapped spot where it is", () => {
    const at = { x: 100, y: -50 };
    const zoom = zoomAround(NO_ZOOM, 2, at);
    // The photo point under the finger: (at - offset) / scale is the same before and after.
    expect((at.x - zoom.x) / zoom.scale).toBe(at.x);
    expect((at.y - zoom.y) / zoom.scale).toBe(at.y);
  });

  it("limits the scale to 1×–4×", () => {
    expect(zoomAround(NO_ZOOM, 0.2, { x: 0, y: 0 }).scale).toBe(1);
    expect(zoomAround(NO_ZOOM, 99, { x: 0, y: 0 }).scale).toBe(MAX_ZOOM);
  });

  it("stops at the photo's edges and centres a side that fits", () => {
    const photo = { width: 400, height: 500 };
    const screen = { width: 1000, height: 600 };
    const zoom = clampZoom({ scale: 2, x: 900, y: 900 }, photo, screen);
    expect(zoom).toEqual({ scale: 2, x: 0, y: 200 });
  });
});

describe("cmToInch", () => {
  it("rounds to the nearest half inch", () => {
    expect([51, 70, 41.5].map(cmToInch)).toEqual([20, 27.5, 16.5]);
  });
});
