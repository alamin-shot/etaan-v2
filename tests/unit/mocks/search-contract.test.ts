import { describe, expect, it } from "vitest";

import { expectShape, getOk } from "../../helpers/contract";
import { productCardListSchema } from "@/validations/api/catalog/product-card-schema";
import { productListMetaSchema } from "@/validations/api/product-list-meta-schema";
import { suggestResultSchema } from "@/validations/api/search/search-schemas";

describe("search mocks match the contract", () => {
  it("search returns cards with pagination and facets", async () => {
    const body = await getOk("/search", { q: "jeans", colour: "navy" });
    expectShape(productCardListSchema, body.data);
    expectShape(productListMetaSchema.required({ facets: true }), body.meta);
    expect(productCardListSchema.parse(body.data).length).toBeGreaterThan(0);
  });

  it("suggestions in Bangla: up to 6 products and 5 categories", async () => {
    const body = await getOk("/search/suggest", { q: "শার্ট", locale: "bn" });
    expectShape(suggestResultSchema, body.data);
    const { products, categories } = suggestResultSchema.parse(body.data);
    expect(products.length).toBe(6);
    expect(categories.map((c) => c.href)).toContain("/c/men/shirts");
    expect(categories.find((c) => c.href === "/c/men/shirts")?.parentName).toBe(
      "পুরুষ",
    );
  });
});
