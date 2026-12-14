import { describe, expect, it } from "vitest";

import { fill } from "@/lib/text/fill";
import { formatNumber } from "@/lib/text/format-number";

describe("fill", () => {
  it("replaces known placeholders and keeps unknown ones", () => {
    expect(fill("Page {n} of {total}", { n: 2, total: 9 })).toBe("Page 2 of 9");
    expect(fill("{x} left", {})).toBe("{x} left");
  });

  it("works with Bangla digits from formatNumber", () => {
    expect(fill("পৃষ্ঠা {n}", { n: formatNumber(12, "bn") })).toBe("পৃষ্ঠা ১২");
  });
});
