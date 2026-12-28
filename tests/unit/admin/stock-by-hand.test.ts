import { describe, expect, it } from "vitest";

import { toStockAdjust } from "@/lib/admin/purchasing/to-stock-adjust";
import { reportColumns } from "@/lib/admin/reports/report-columns";
import { reportRequest } from "@/lib/admin/reports/report-request";
import { stockAdjustSchema } from "@/validations/api/admin/stock-adjust-schemas";
import { createAdjustFormSchema } from "@/validations/admin/stock-adjust-form-schema";
import purchasing from "@/messages/en/admin-purchasing.json";

describe("stock by hand", () => {
  const line = {
    skuId: "a-M",
    name: "A",
    options: "M",
    image: null,
    cost: null,
  };
  const lines = [{ ...line, stock: 3, qty: "2" }];
  const form = {
    reason: "damaged",
    direction: "add" as const,
    note: "",
    lines,
  };
  const adjust = createAdjustFormSchema(purchasing.errors);

  it("the reason decides plus or minus; other asks", () => {
    const change = (v: object) =>
      toStockAdjust({ ...form, ...v }).lines[0]?.change;
    expect(change({})).toBe(-2);
    expect(change({ reason: "found" })).toBe(2);
    expect(change({ reason: "other" })).toBe(2);
    expect(stockAdjustSchema.safeParse(toStockAdjust(form)).success).toBe(true);
  });

  it("never below zero, and other needs a note", () => {
    const many = [{ ...line, stock: 3, qty: "4" }];
    expect(adjust.safeParse({ ...form, lines: many }).success).toBe(false);
    const found = { ...form, reason: "found", lines: many };
    expect(adjust.safeParse(found).success).toBe(true);
    expect(adjust.safeParse({ ...form, reason: "other" }).success).toBe(false);
  });
});

describe("stock report", () => {
  it("hides colour, size and value where they don't belong", () => {
    const totals = { inStock: 1 };
    const kind = "stock" as const;
    expect(reportColumns({ kind }, { totals })).not.toContain("value");
    expect(reportColumns({ kind }, { totals })).not.toContain("size");
    const all = reportColumns({ kind, product: "p" }, { totals: { value: 1 } });
    expect(all).toHaveLength(6);
    const days = { kind, from: "2026-12-01", to: "2026-12-02" };
    const { query } = reportRequest({ ...days, category: "c", product: "p" });
    expect(query).toEqual({ from: days.from, to: days.to, productId: "p" });
  });
});
