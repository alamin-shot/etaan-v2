import { describe, expect, it } from "vitest";

import { qrPath } from "@/lib/qr/qr-path";

describe("QR code", () => {
  it("draws squares inside the empty edge of 4 cells", () => {
    const { path, size } = qrPath("otpauth://totp/Shop:me?secret=ABC");
    const cells = [...path.matchAll(/M(\d+) (\d+)h1/g)].map(([, x, y]) => [
      Number(x),
      Number(y),
    ]);
    expect(cells[0]).toEqual([4, 4]);
    expect(Math.min(...cells.flat())).toBe(4);
    expect(Math.max(...cells.flat())).toBe(size - 5);
  });
});
