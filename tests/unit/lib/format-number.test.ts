import { describe, expect, it } from "vitest";

import { formatNumber } from "@/lib/text/format-number";
import { formatTwoDigits } from "@/lib/text/format-two-digits";

describe("formatNumber", () => {
  it("gives the same text as Intl, with and without the fast path", () => {
    for (const value of [0, 7, 12, 999, 1_000, 123_456, 2.5, -4]) {
      expect(formatNumber(value)).toBe(
        new Intl.NumberFormat("en-BD").format(value),
      );
    }
  });

  it("pads clock numbers to two digits", () => {
    expect(formatTwoDigits(8)).toBe("08");
    expect(formatTwoDigits(120)).toBe("120");
  });
});
