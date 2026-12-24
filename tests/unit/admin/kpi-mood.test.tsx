import { render, screen } from "@testing-library/react";
import { describe, expect, it } from "vitest";

import { StatCard } from "@/components/shared/admin";
import { kpiDelta } from "@/lib/admin/format-kpi";
import admin from "@/messages/en/admin.json";
import type { OverviewKpi } from "@/types/api/admin/overview";

const t = admin.overview;
const kpi = (key: OverviewKpi["key"], value: number): OverviewKpi => ({
  key,
  format: key === "returnRate" ? "percent" : "count",
  value,
  previous: 100,
});

describe("KPI change colour", () => {
  it.each([
    ["returnRate", 80, "down", "good"],
    ["returnRate", 120, "up", "bad"],
    ["returnRate", 100, "flat", "neutral"],
    ["orders", 80, "down", "bad"],
    ["orders", 120, "up", "good"],
    ["codDue", 80, "down", "bad"],
  ] as const)("%s at %i: %s is %s news", (key, value, direction, mood) => {
    expect(kpiDelta(kpi(key, value), t)).toMatchObject({ direction, mood });
  });

  it("a jump over 999% says New instead of a percentage (D-310)", () => {
    expect(kpiDelta(kpi("codDue", 1099), t).percent).toBe("999%");
    expect(kpiDelta(kpi("codDue", 7941), t)).toMatchObject({
      direction: "up",
      mood: "good",
      percent: "New",
      text: "Far above the previous period",
    });
  });

  it("the card shows a falling return rate in green with a down arrow", () => {
    render(
      <StatCard
        label="Return rate"
        kpi={kpi("returnRate", 80)}
        t={t}
        icon="undo"
        tone="danger"
      />,
    );
    expect(screen.getByText("↓ 20%")).toHaveClass("text-success");
  });
});
