import { describe, expect, it } from "vitest";

import { variantState } from "@/lib/catalog/variant-state";
import { parseVariant } from "@/lib/params/product/parse-variant";
import { variantSearch } from "@/lib/params/product/variant-search";
import type { Availability } from "@/types/api/catalog";

const options = {
  colours: [{ code: "white" }, { code: "navy" }],
  sizes: [{ code: "S" }, { code: "M" }],
};
const skus = options.colours.flatMap((colour) =>
  options.sizes.map((size) => ({
    id: `${colour.code}-${size.code}`,
    colour: colour.code,
    size: size.code,
  })),
);
const sku = (
  skuId: string,
  amount: number,
  stock: Availability[number]["stock"],
) => ({ skuId, price: { amount, currency: "BDT" as const }, stock });
const availability: Availability = [
  sku("white-S", 100_000, { status: "out" }),
  sku("white-M", 120_000, { status: "low", qty: 2 }),
  sku("navy-S", 90_000, { status: "out" }),
  sku("navy-M", 90_000, { status: "out" }),
];

describe("product variant (D-033, §13)", () => {
  it("falls back to the first colour and no size for unknown values", () => {
    const search = new URLSearchParams("colour=pink&size=XXL");
    expect(parseVariant(search, options)).toEqual({
      colour: "white",
      size: undefined,
    });
  });

  it("keeps other params and clears the size with a new colour", () => {
    expect(
      variantSearch("?utm=a&colour=white&size=M", { colour: "navy" }),
    ).toBe("?utm=a&colour=navy");
  });

  it("without a size shows the price of a size that can be bought", () => {
    const state = variantState(skus, availability, { colour: "white" });
    expect(state.priced?.price.amount).toBe(120_000);
    expect(state.stock).toBeUndefined();
    expect(state.isSizeSoldOut("S")).toBe(true);
    expect(state.isSizeSoldOut("M")).toBe(false);
    expect(state.isColourSoldOut("navy")).toBe(true);
  });

  it("uses the chosen SKU, and marks nothing sold out without data", () => {
    const chosen = { colour: "white", size: "S" };
    const state = variantState(skus, availability, chosen);
    expect(state.priced?.price.amount).toBe(100_000);
    expect(state.stock?.status).toBe("out");
    const empty = variantState(skus, [], chosen);
    expect(empty.priced).toBeUndefined();
    expect(empty.isColourSoldOut("white")).toBe(false);
  });
});
