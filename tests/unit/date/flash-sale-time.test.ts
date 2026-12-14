import { describe, expect, it } from "vitest";

import { formatDateTime } from "@/lib/date/format-date-time";
import { splitDuration } from "@/lib/date/split-duration";
import { slideLabel } from "@/lib/text/slide-label";

describe("flash sale time (D-034, D-219)", () => {
  it("shows the end in Bangladesh time, in natural words", () => {
    const end = "2026-12-08T18:00:00Z";
    expect(formatDateTime(end, "en")).toMatch(/^December 9, 12:00\sAM$/);
    expect(formatDateTime(end, "bn")).toBe("৯ ডিসেম্বর, রাত ১২:০০");
  });

  it("splits what is left and never goes below zero", () => {
    expect(splitDuration(90_061_999)).toEqual({
      days: 1,
      hours: 1,
      minutes: 1,
      seconds: 1,
    });
    expect(splitDuration(-5).seconds).toBe(0);
  });

  it("counts slides in the language's digits", () => {
    expect(slideLabel("{total}টির মধ্যে {n}", "bn")(1, 2)).toBe("২টির মধ্যে ১");
  });
});
