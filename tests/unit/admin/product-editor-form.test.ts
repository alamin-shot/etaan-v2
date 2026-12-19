import { describe, expect, it } from "vitest";

import { firstErrorTab } from "@/lib/admin/products/first-error-tab";
import { createProductFormSchema } from "@/validations/admin/product-form-schema";
import messages from "@/messages/en/admin.json";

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
  seoTitle: "",
  seoDescription: "",
  photos: [],
  lowStockThreshold: "5",
  stock: [],
};
const errorsOf = (overrides: Record<string, unknown>) => {
  const result = schema.safeParse({ ...valid, ...overrides });
  return result.success
    ? []
    : result.error.issues.map((issue) => String(issue.path[0]));
};

describe("product editor form (D-262)", () => {
  it("accepts a valid product", () => {
    expect(errorsOf({})).toEqual([]);
  });

  it("refuses part-taka prices, a compare-at not above the price, and long SEO text", () => {
    expect(errorsOf({ price: 150050 })).toEqual(["price"]);
    expect(errorsOf({ compareAtPrice: 150000 })).toEqual(["compareAtPrice"]);
    expect(errorsOf({ seoTitle: "x".repeat(61) })).toEqual(["seoTitle"]);
    expect(errorsOf({ seoDescription: "x".repeat(161) })).toEqual([
      "seoDescription",
    ]);
  });

  it("needs 1–6 colours and at least one size", () => {
    expect(errorsOf({ colours: [] })).toEqual(["colours"]);
    expect(errorsOf({ colours: Array(7).fill("white") })).toEqual(["colours"]);
    expect(errorsOf({ sizes: [] })).toEqual(["sizes"]);
  });

  it("opens the first tab in tab order that holds an error", () => {
    expect(firstErrorTab(["seoTitle", "price"])).toBe("variants");
    expect(firstErrorTab(["seoTitle"])).toBe("seo");
    expect(firstErrorTab(["seoTitle", "photos"])).toBe("photos");
    expect(firstErrorTab(["price", "name"])).toBe("basics");
  });
});
