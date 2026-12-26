import { describe, expect, it } from "vitest";

import { stockChanges } from "@/lib/admin/products/stock-changes";
import { createProductFormSchema } from "@/validations/admin/product-form-schema";
import messages from "@/messages/en/admin.json";

const line = (colour: string, size: string, qty: string) => ({
  colour,
  size,
  qty,
});

const schema = createProductFormSchema(messages.productEditor.errors);
const valid = {
  name: "Linen shirt",
  slug: "linen-shirt",
  description: "Soft linen.",
  categoryId: "men/shirts",
  ageGroup: null,
  productType: "shirt",
  fit: null,
  season: null,
  status: "draft",
  colours: ["white"],
  sizes: ["M"],
  price: 150000,
  compareAtPrice: null,
  photos: [],
  lowStockThreshold: "5",
  stock: [],
  details: "",
  care: "",
  modelSize: "",
  modelHeight: "",
  publishAt: { day: "", time: "00:00" },
};

describe("stock cells → checked set (L2, D-267)", () => {
  it("sends only changed, still-chosen, saved cells with the loaded number", () => {
    const loaded = [line("white", "M", "3"), line("white", "L", "0")];
    const current = [line("white", "M", "5"), line("white", "L", "0")];
    expect(stockChanges(current, loaded, ["white"], ["M", "L"])).toEqual([
      { colour: "white", size: "M", from: 3, to: 5 },
    ]);
    expect(stockChanges(current, loaded, ["white"], ["L"])).toEqual([]);
    expect(stockChanges(current, undefined, ["white"], ["M"])).toEqual([]);
  });

  it("the form takes stock 0–9,999 and a threshold 0–99, whole numbers only", () => {
    const ok = (overrides: Record<string, unknown>) =>
      schema.safeParse({ ...valid, ...overrides }).success;
    expect(ok({ stock: [line("white", "M", "9999")] })).toBe(true);
    for (const qty of ["10000", "-1", "1.5", ""]) {
      expect(ok({ stock: [line("white", "M", qty)] })).toBe(false);
    }
    expect(ok({ lowStockThreshold: "99" })).toBe(true);
    expect(ok({ lowStockThreshold: "100" })).toBe(false);
  });
});
