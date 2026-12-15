import { describe, expect, it } from "vitest";

import { formatDateTime } from "@/lib/date/format-date-time";
import { splitDuration } from "@/lib/date/split-duration";
import { slideLabel } from "@/lib/text/slide-label";

describe("flash sale time (D-034, D-219)", () => {
  it("shows the end in Bangladesh time, in natural words", () => {
    const end = "2026-12-08T18:00:00Z";
    expect(formatDateTime(end)).toMatch(/^December 9, 12:00\sAM$/);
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

  it("fills the slide template", () => {
    expect(slideLabel("Slide {n} of {total}")(1, 2)).toBe("Slide 1 of 2");
  });
});
