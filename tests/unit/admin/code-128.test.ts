import { describe, expect, it } from "vitest";

import { CODE_128_WIDTHS } from "@/constants/admin/code-128";
import { code128 } from "@/lib/admin/barcode/code-128";

const widthOf = (code: string) =>
  [...code].reduce((sum, digit) => sum + Number(digit), 0);

// Reads the bars back the way a scanner does: 11 modules per character, the end has 13.
function read(text: string) {
  const shape = code128(text);
  if (!shape) return null;
  const line = Array.from({ length: shape.width }, () => "0");
  for (const { x, width } of shape.bars) line.fill("1", x, x + width);
  const bits = CODE_128_WIDTHS.map((code) =>
    [...code].map((n, i) => (i % 2 ? "0" : "1").repeat(Number(n))).join(""),
  );
  const parts = line.join("").match(/^(.{11})(.+)(.{11})(.{13})$/);
  const values = (parts?.[2]?.match(/.{11}/g) ?? []).map((part) =>
    bits.indexOf(part),
  );
  return {
    text: values.map((value) => String.fromCharCode(value + 32)).join(""),
    check: bits.indexOf(parts?.[3] ?? ""),
    frame: [bits.indexOf(parts?.[1] ?? ""), bits.indexOf(parts?.[4] ?? "")],
  };
}

describe("barcodes", () => {
  it("has 107 different patterns of the right width", () => {
    expect(new Set(CODE_128_WIDTHS).size).toBe(107);
    expect(new Set(CODE_128_WIDTHS.slice(0, 106).map(widthOf))).toEqual(
      new Set([11]),
    );
  });

  it("can be read back", () => {
    for (const text of ["ET-10000001", "polo_white-M", "PTH 42/7"]) {
      const result = read(text);
      expect(result?.text).toBe(text);
      expect(result?.frame).toEqual([104, 106]);
    }
    // The textbook example has check digit 54 in set A; set B starts one higher.
    expect(read("PJJ123C")?.check).toBe(55);
  });

  it("refuses what a scanner can't read", () => {
    expect(code128("")).toBeNull();
    expect(code128("শার্ট")).toBeNull();
    expect(code128("x".repeat(41))).toBeNull();
  });
});
