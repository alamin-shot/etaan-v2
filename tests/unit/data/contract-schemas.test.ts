import { describe, expect, it } from "vitest";

import { productListQuerySchema } from "@/validations/api/catalog/product-query-schema";
import { moneySchema } from "@/validations/api/common-schemas";
import { suggestQuerySchema } from "@/validations/api/search/search-schemas";

describe("contract schemas", () => {
  it("applies listing defaults and accepts repeated keys", () => {
    const parsed = productListQuerySchema.parse({
      locale: "en",
      category: "men/shirts",
      size: ["M", "L"],
      colour: "navy",
      page: "2",
      inStock: "true",
    });
    expect(parsed).toMatchObject({
      sort: "relevance",
      page: 2,
      pageSize: 24,
      size: ["M", "L"],
      colour: ["navy"],
      fit: [],
      inStock: true,
    });
  });

  it("rejects a page size over 48 and a bad category path", () => {
    expect(
      productListQuerySchema.safeParse({ locale: "en", pageSize: "49" })
        .success,
    ).toBe(false);
    expect(
      productListQuerySchema.safeParse({ locale: "en", category: "../x" })
        .success,
    ).toBe(false);
  });

  it("needs a locale and at least 2 characters for suggestions", () => {
    expect(suggestQuerySchema.safeParse({ locale: "bn", q: "a" }).success).toBe(
      false,
    );
    expect(suggestQuerySchema.safeParse({ q: "shirt" }).success).toBe(false);
    expect(
      suggestQuerySchema.safeParse({ locale: "bn", q: "sh" }).success,
    ).toBe(true);
  });

  it("keeps money as integer poisha in BDT", () => {
    expect(
      moneySchema.safeParse({ amount: 125000, currency: "BDT" }).success,
    ).toBe(true);
    expect(
      moneySchema.safeParse({ amount: 12.5, currency: "BDT" }).success,
    ).toBe(false);
    expect(
      moneySchema.safeParse({ amount: 100, currency: "USD" }).success,
    ).toBe(false);
  });
});
