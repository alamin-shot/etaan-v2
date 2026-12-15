import { describe, expect, it } from "vitest";

import { fill } from "@/lib/text/fill";
import { formatNumber } from "@/lib/text/format-number";

describe("fill", () => {
  it("replaces known placeholders and keeps unknown ones", () => {
    expect(fill("Page {n} of {total}", { n: 2, total: 9 })).toBe("Page 2 of 9");
    expect(fill("{x} left", {})).toBe("{x} left");
  });

  it("works with numbers from formatNumber", () => {
    expect(fill("Page {n}", { n: formatNumber(1_200) })).toBe("Page 1,200");
  });
});
