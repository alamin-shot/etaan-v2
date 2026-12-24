import { describe, expect, it } from "vitest";

import { staffTime } from "@/lib/date/staff-time";

const now = new Date("2026-12-24T06:00:00Z"); // noon in Dhaka
const short = (iso: string) => staffTime(iso, "Today", now).short;

describe("staffTime (D-310)", () => {
  it("today shows the time, in Bangladesh time", () => {
    expect(short("2026-12-24T03:24:00Z")).toMatch(/^Today, 9:24.AM$/i);
    // 23 December in UTC, already the 24th in Dhaka.
    expect(short("2026-12-23T18:30:00Z")).toMatch(/^Today, 12:30.AM$/i);
  });

  it("other days show the date; other years also the year", () => {
    expect(short("2026-12-23T17:30:00Z")).toBe("Dec 23");
    expect(short("2025-11-29T00:00:00Z")).toBe("Nov 29, 2025");
  });

  it("the full text always has date, year and time", () => {
    expect(staffTime("2026-11-29T00:00:00Z", "Today", now).full).toMatch(
      /^Nov 29, 2026, 6:00.AM$/i,
    );
  });
});
