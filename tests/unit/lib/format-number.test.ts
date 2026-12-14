import { describe, expect, it } from "vitest";

import { formatNumber } from "@/lib/text/format-number";
import { formatTwoDigits } from "@/lib/text/format-two-digits";

describe("formatNumber", () => {
  it("gives the same text as Intl, with and without the fast path", () => {
    for (const value of [0, 7, 12, 999, 1_000, 123_456, 2.5, -4]) {
      for (const [locale, tag] of [
        ["en", "en-BD"],
        ["bn", "bn-BD"],
      ] as const) {
        expect(formatNumber(value, locale)).toBe(
          new Intl.NumberFormat(tag).format(value),
        );
      }
    }
  });

  it("pads clock numbers in the locale's digits", () => {
    expect(formatTwoDigits(8, "en")).toBe("08");
    expect(formatTwoDigits(8, "bn")).toBe("০৮");
    expect(formatTwoDigits(120, "bn")).toBe("১২০");
  });
});
