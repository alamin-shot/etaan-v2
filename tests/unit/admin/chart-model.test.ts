import { describe, expect, it } from "vitest";

import { chartModel } from "@/lib/admin/charts/chart-model";
import { formatAxisMoney } from "@/lib/admin/charts/format-axis-money";

const days = (count: number) =>
  Array.from({ length: count }, (_, index) => ({
    date: `2026-12-${String(index + 1).padStart(2, "0")}`,
    value: (index + 1) * 1_000_000,
    previous: 500_000,
  }));

describe("chartModel", () => {
  it("puts each day in the middle of its column, highest value on top", () => {
    const { points } = chartModel(days(4));
    expect(points.map((p) => p.x)).toEqual([12.5, 37.5, 62.5, 87.5]);
    expect(points[3]?.y).toBeLessThan(points[0]?.y ?? 0);
    expect(points[0]).toMatchObject({
      dateText: "Dec 1",
      currentText: "৳10,000",
      previousText: "৳5,000",
    });
  });

  it("keeps at most 5 date labels, however long the period", () => {
    for (const count of [1, 7, 30]) {
      const { xTicks } = chartModel(days(count));
      expect(xTicks.length).toBeGreaterThan(0);
      expect(xTicks.length).toBeLessThanOrEqual(5);
    }
  });

  it("draws a single day and a period without sales with real numbers", () => {
    expect(chartModel(days(1)).points[0]?.x).toBe(50);
    const flat = chartModel([{ date: "2026-12-01", value: 0, previous: 0 }]);
    expect(flat.points[0]?.y).toBe(98);
    expect(JSON.stringify(flat)).not.toMatch(/NaN|null/);
  });
});

describe("formatAxisMoney", () => {
  it.each([
    [0, "৳0"],
    [12_000_000, "৳120K"],
    [130_000_000, "৳1.3M"],
  ])("%i poisha → %s", (poisha, text) => {
    expect(formatAxisMoney(poisha)).toBe(text);
  });
});
