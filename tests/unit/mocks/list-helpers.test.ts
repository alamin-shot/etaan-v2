import { describe, expect, it } from "vitest";

import { MOCK_PRODUCTS } from "@/mocks/data/catalog/products";
import { filterProducts } from "@/mocks/helpers/filter-products";
import { paginate } from "@/mocks/helpers/paginate";
import { priceAt } from "@/mocks/helpers/price-at";
import { searchProducts } from "@/mocks/helpers/search-products";
import { sortProducts } from "@/mocks/helpers/sort-products";
import { productListQuerySchema } from "@/validations/api/catalog/product-query-schema";

const now = new Date("2026-12-06T12:00:00+06:00");
const priced = MOCK_PRODUCTS.map((product) => priceAt(product, now));
const filters = (input: Record<string, unknown>) =>
  productListQuerySchema.parse({ locale: "en", ...input });

describe("mock list helpers", () => {
  it("has 120 products with 3 colours and 5 sizes each", () => {
    expect(MOCK_PRODUCTS).toHaveLength(120);
    for (const product of MOCK_PRODUCTS) {
      expect(product.colours).toHaveLength(3);
      expect(product.sizes).toHaveLength(5);
    }
    expect(new Set(MOCK_PRODUCTS.map((p) => p.slug)).size).toBe(120);
  });

  it("paginates with meta and returns an empty page past the end", () => {
    const first = paginate([1, 2, 3, 4, 5], 1, 2);
    expect(first).toEqual({
      items: [1, 2],
      pagination: { page: 1, pageSize: 2, total: 5, totalPages: 3 },
    });
    expect(paginate([1, 2, 3], 9, 2).items).toEqual([]);
  });

  it("filters OR inside a facet and AND across facets", () => {
    const result = filterProducts(
      priced,
      filters({ colour: ["navy", "black"], fit: "slim" }),
    );
    expect(result.length).toBeGreaterThan(0);
    for (const product of result) {
      expect(product.fit).toBe("slim");
      expect(product.colours.some((c) => c === "navy" || c === "black")).toBe(
        true,
      );
    }
  });

  it("filters by current price in poisha and by stock", () => {
    const cheap = filterProducts(priced, filters({ priceMax: "70000" }));
    expect(cheap.every((p) => p.currentPrice <= 70000)).toBe(true);
    const inStock = filterProducts(priced, filters({ inStock: "true" }));
    expect(inStock.some((p) => p.slug === "corduroy-overshirt")).toBe(false);
  });

  it("sorts by price both ways and keeps relevance order", () => {
    const asc = sortProducts(priced, "price_asc", "en");
    expect(asc[0]?.currentPrice).toBeLessThanOrEqual(
      asc.at(-1)?.currentPrice ?? 0,
    );
    const desc = sortProducts(priced, "price_desc", "en");
    expect(desc[0]?.currentPrice).toBe(asc.at(-1)?.currentPrice);
    expect(sortProducts(priced, "relevance", "en")).toBe(priced);
  });

  it("searches English and Bangla names, ranking name hits first", () => {
    expect(searchProducts(priced, "oxford")[0]?.slug).toMatch(/oxford/);
    expect(searchProducts(priced, "পাঞ্জাবি").length).toBe(8);
    expect(
      searchProducts(priced, "navy jeans").every((p) =>
        p.colours.includes("navy"),
      ),
    ).toBe(true);
    expect(searchProducts(priced, "zzzz")).toEqual([]);
  });
});
