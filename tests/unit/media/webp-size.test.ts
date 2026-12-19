import sharp from "sharp";
import { describe, expect, it } from "vitest";

import { checkPhotoFile } from "@/lib/media/check-photo-file";
import { webpSize } from "@/lib/media/webp-size";

const image = (channels: 3 | 4) =>
  sharp({
    create: { width: 37, height: 21, channels, background: "#808080" },
  });

describe("photo file checks (L1, D-264)", () => {
  it("reads the size of lossy, lossless and extended (alpha) WebP", async () => {
    const lossy = await image(3).webp().toBuffer();
    const lossless = await image(3).webp({ lossless: true }).toBuffer();
    const alpha = await image(4).webp().toBuffer();
    for (const bytes of [lossy, lossless, alpha]) {
      expect(webpSize(bytes)).toEqual({ width: 37, height: 21 });
    }
  });

  it("refuses bytes that are not WebP", async () => {
    expect(webpSize(await image(3).png().toBuffer())).toBeNull();
    expect(webpSize(new Uint8Array(10))).toBeNull();
  });

  it("takes JPEG, PNG and WebP up to 20 MB, nothing else (no HEIC)", () => {
    const file = (type: string, size = 10) =>
      new File([new Uint8Array(size)], "p", { type });
    expect(checkPhotoFile(file("image/jpeg"))).toBeNull();
    expect(checkPhotoFile(file("image/png"))).toBeNull();
    expect(checkPhotoFile(file("image/webp"))).toBeNull();
    expect(checkPhotoFile(file("image/heic"))).toBe("badType");
    expect(checkPhotoFile(file("image/webp", 20 * 1024 * 1024 + 1))).toBe(
      "tooBig",
    );
  });
});
