import { describe, expect, it } from "vitest";

import { formatIsoDate } from "@/lib/date/format-date";
import {
  addDays,
  addMonths,
  isWithin,
  todayInDhaka,
} from "@/lib/date/iso-date";
import { monthGrid } from "@/lib/date/month-grid";
import { weekStart } from "@/lib/date/week-start";

describe("date helpers", () => {
  it("adds days across months and years", () => {
    expect(addDays("2026-12-31", 1)).toBe("2027-01-01");
    expect(addDays("2026-03-01", -1)).toBe("2026-02-28");
  });

  it("clamps addMonths to the month's last day", () => {
    expect(addMonths("2026-01-31", 1)).toBe("2026-02-28");
    expect(addMonths("2028-01-31", 1)).toBe("2028-02-29");
    expect(addMonths("2026-01-15", -1)).toBe("2025-12-15");
  });

  it("checks min and max", () => {
    expect(isWithin("2026-12-05", "2026-12-01", "2026-12-31")).toBe(true);
    expect(isWithin("2026-11-30", "2026-12-01")).toBe(false);
  });

  it("uses the Dhaka date, not the device date", () => {
    expect(todayInDhaka(new Date("2026-12-04T19:30:00Z"))).toBe("2026-12-05");
  });

  it("builds full weeks starting on the locale's first day", () => {
    const sunday = weekStart("bn-BD");
    expect(sunday).toBe(0);
    const weeks = monthGrid("2026-12-15", sunday);
    expect(weeks[0]?.[0]).toBe("2026-11-29");
    expect(weeks.at(-1)?.at(-1)).toBe("2027-01-02");
    expect(weeks.every((w) => w.length === 7)).toBe(true);
  });

  it("formats with Bangla digits on /bn", () => {
    expect(formatIsoDate("2026-12-25", "bn", { day: "numeric" })).toBe("২৫");
    expect(formatIsoDate("2026-12-25", "en", { dateStyle: "long" })).toBe(
      "December 25, 2026",
    );
  });
});
