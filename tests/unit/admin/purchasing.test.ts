import { describe, expect, it } from "vitest";

import { countSummary } from "@/lib/admin/purchasing/count-difference";
import { profitOf } from "@/lib/admin/purchasing/profit-of";
import {
  emptyPurchase,
  purchaseSum,
  toPurchaseWrite,
} from "@/lib/admin/purchasing/purchase-form";
import t from "@/messages/en/admin-purchasing.json";
import {
  createCountFormSchema,
  createPurchaseFormSchema,
} from "@/validations/admin/purchasing-form-schemas";
import { purchaseWriteSchema } from "@/validations/api/admin/purchase-schemas";

const line = (qty: string, cost: number | null = 50000, stock = 3) => ({
  skuId: "polo-white-M",
  name: "Polo",
  options: "White · M",
  image: null,
  stock,
  qty,
  cost,
});

// Plan 25 M: purchases, counts and profit.
describe("purchasing", () => {
  it("checks a purchase and sends numbers", () => {
    const form = {
      ...emptyPurchase("2026-12-24", "sup-1"),
      lines: [line("10")],
    };
    const first = (values: object) =>
      createPurchaseFormSchema(t.errors).safeParse({ ...form, ...values }).error
        ?.issues[0]?.message;
    expect(first({})).toBeUndefined();
    expect(first({ supplierId: "" })).toBe(t.errors.supplier);
    expect(first({ lines: [] })).toBe(t.errors.lines);
    expect(first({ lines: [line("0")] })).toBe(t.errors.qty);
    expect(first({ lines: [line("1", null)] })).toBe(t.errors.cost);
    const body = toPurchaseWrite(form);
    expect(purchaseWriteSchema.parse(body)).toEqual(body);
    expect(body.lines).toEqual([
      { skuId: "polo-white-M", qty: 10, cost: 50000 },
    ]);
    expect(purchaseSum([line("10"), line("")], 20000)).toEqual({
      count: 10,
      total: 520000,
    });
  });

  it("counts what differs; zero is a count, empty is not", () => {
    const lines = [line("3"), line("0"), line("")];
    expect(countSummary(lines)).toEqual({ count: 2, different: 1 });
    const check = createCountFormSchema(t.errors);
    expect(check.safeParse({ note: "", lines: [line("0")] }).success).toBe(
      true,
    );
    expect(check.safeParse({ note: "", lines }).success).toBe(false);
  });

  it("profit and margin", () => {
    expect(profitOf(150000, 90000)).toEqual({ profit: 60000, margin: 40 });
    expect(profitOf(100000, 120000)).toEqual({ profit: -20000, margin: -20 });
    expect(profitOf(100000, null)).toEqual({ profit: null, margin: null });
  });
});
