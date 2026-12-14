import { describe, expect, it } from "vitest";

import { parseListingParams } from "@/lib/params/listing/parse-listing-params";
import { restoredPages } from "@/lib/params/listing/restored-pages";
import { serializeListingParams } from "@/lib/params/listing/serialize-listing-params";
import { toProductQuery } from "@/lib/params/listing/to-product-query";
import { facetsSchema } from "@/validations/api/catalog/facets-schema";

const FREE = { amount: 0, currency: "BDT" };
const FACETS = facetsSchema.parse({
  ...{ size: [], fit: [], season: [], productType: [] },
  colour: [{ code: "red", label: "Red", swatch: "#ff0000", count: 1 }],
  price: { min: FREE, max: FREE },
});
const parse = (raw: Record<string, string | string[]>) =>
  parseListingParams(raw, "newest");

describe("listing params (§13.2, D-217)", () => {
  it("applies defaults when the URL has nothing", () => {
    expect(parse({})).toEqual({
      productType: [],
      colour: [],
      size: [],
      season: [],
      fit: [],
      sort: "newest",
      page: 1,
      view: "default",
      inStock: false,
    });
  });

  it("parses every value and drops bad ones", () => {
    const params = parse({
      colour: "red,NAVY,red,<x>",
      size: ["m", "l"],
      sort: "price_asc",
      page: "3",
      view: "compact",
      price: "2000-500",
      inStock: "1",
    });
    expect(params).toMatchObject({
      colour: ["red", "navy"],
      size: ["m"],
      sort: "price_asc",
      page: 3,
      view: "compact",
      priceMin: 500,
      priceMax: 2000,
      inStock: true,
    });
    expect(parse({ sort: "cheap", page: "-2", view: "huge" })).toMatchObject({
      sort: "newest",
      page: 1,
      view: "default",
    });
    expect(parse({ price: "1-2-3" }).priceMin).toBeUndefined();
    expect(parse({ price: "500-" })).toMatchObject({ priceMin: 500 });
  });

  it("serializes back to one stable URL, leaving defaults out", () => {
    expect(serializeListingParams(parse({}), "newest")).toBe("");
    const url =
      "?colour=red%2Cnavy&price=500-2000&inStock=1&sort=price_asc&page=2";
    const params = parse({
      sort: "price_asc",
      inStock: "1",
      price: "500-2000",
      colour: "red,navy",
      page: "2",
    });
    expect(serializeListingParams(params, "newest")).toBe(url);
    expect(serializeListingParams(params, "price_asc")).not.toContain("sort");
  });

  it("builds the API query: poisha, known codes only", () => {
    const query = toProductQuery(parse({ colour: "red,navy", price: "5-10" }), {
      locale: "en",
      page: 2,
      category: "men/shirts",
      facets: FACETS,
    });
    expect(query).toMatchObject({
      category: "men/shirts",
      colour: ["red"],
      priceMin: 500,
      priceMax: 1000,
      page: 2,
      pageSize: 24,
    });
  });

  it("restores pages 1..n, capped at 5 and at the last page", () => {
    expect(restoredPages(3)).toEqual([1, 2, 3]);
    expect(restoredPages(9)).toEqual([1, 2, 3, 4, 5]);
    expect(restoredPages(4, 2)).toEqual([1, 2]);
    expect(restoredPages(1, 0)).toEqual([1]);
  });
});
