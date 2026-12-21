import { describe, expect, it } from "vitest";

import { formatKpiValue, kpiDelta } from "@/lib/admin/format-kpi";
import { overviewPeriod } from "@/lib/admin/overview-period";
import admin from "@/messages/en/admin.json";

describe("overview periods (D-250 Q5)", () => {
  it("presets end today; the previous period has the same length", () => {
    expect(overviewPeriod({ range: "7d" }, "2026-12-17")).toEqual({
      current: { from: "2026-12-11", to: "2026-12-17" },
      previous: { from: "2026-12-04", to: "2026-12-10" },
      days: 7,
    });
    expect(overviewPeriod({ range: "today" }, "2026-12-17").previous).toEqual({
      from: "2026-12-16",
      to: "2026-12-16",
    });
    expect(overviewPeriod({ range: "30d" }, "2026-12-17").current.from).toBe(
      "2026-11-18",
    );
  });

  it("custom uses its dates; a broken custom range falls back to 7 days", () => {
    expect(
      overviewPeriod(
        { range: "custom", from: "2026-12-01", to: "2026-12-03" },
        "2026-12-17",
      ).previous,
    ).toEqual({ from: "2026-11-28", to: "2026-11-30" });
    expect(
      overviewPeriod(
        { range: "custom", from: "2026-12-05", to: "2026-12-01" },
        "2026-12-17",
      ).days,
    ).toBe(7);
  });

  it("KPI values and change texts", () => {
    const t = admin.overview;
    expect(
      formatKpiValue({
        key: "sales",
        format: "money",
        value: 125_049,
        previous: 0,
      }),
    ).toBe("৳1,250");
    expect(
      formatKpiValue({
        key: "returnRate",
        format: "percent",
        value: 3.4,
        previous: 0,
      }),
    ).toBe("3.4%");
    expect(
      kpiDelta(
        { key: "orders", format: "count", value: 110, previous: 100 },
        t,
      ),
    ).toEqual({
      direction: "up",
      mood: "good",
      text: "Up 10% vs previous period",
      percent: "10%",
    });
    expect(
      kpiDelta({ key: "orders", format: "count", value: 90, previous: 100 }, t)
        .text,
    ).toBe("Down 10% vs previous period");
    expect(
      kpiDelta({ key: "orders", format: "count", value: 5, previous: 0 }, t)
        .text,
    ).toBe(t.deltaFlat);
  });
});
