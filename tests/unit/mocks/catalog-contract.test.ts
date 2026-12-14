import { describe, expect, it } from "vitest";

import { expectShape, getOk } from "../../helpers/contract";
import { availabilitySchema } from "@/validations/api/catalog/availability-schema";
import {
  categoryPageSchema,
  categoryTreeSchema,
} from "@/validations/api/catalog/category-schemas";
import { productCardListSchema } from "@/validations/api/catalog/product-card-schema";
import { productDetailSchema } from "@/validations/api/catalog/product-detail-schema";
import {
  sizeGuideListSchema,
  sizeGuideSchema,
} from "@/validations/api/catalog/size-guide-schemas";
import { productListMetaSchema } from "@/validations/api/product-list-meta-schema";

// Every mock response must match the contract schemas exactly (D-213, §11.7).
describe("catalog mocks match the contract", () => {
  it("category tree and pages", async () => {
    const tree = await getOk("/catalog/categories");
    expectShape(categoryTreeSchema, tree.data);
    for (const path of [
      "men",
      "men/topwear",
      "men/shirts",
      "women/sale",
      "sale",
      "juniors/baby",
    ]) {
      expectShape(
        categoryPageSchema,
        (await getOk(`/catalog/categories/${path}`)).data,
      );
    }
  });

  it("listing with filters, envelope meta and every sort", async () => {
    for (const sort of [
      "relevance",
      "newest",
      "best_selling",
      "price_asc",
      "price_desc",
      "name_asc",
    ]) {
      const body = await getOk("/catalog/products", {
        category: "men",
        sort,
        pageSize: "48",
      });
      expectShape(productCardListSchema, body.data);
      expectShape(productListMetaSchema, body.meta);
    }
    const sale = await getOk("/catalog/products", { category: "women/sale" });
    const saleCards = productCardListSchema.parse(sale.data);
    expect(saleCards.every((card) => card.compareAtPrice)).toBe(true);
    const shopWide = await getOk("/catalog/products", { category: "sale" });
    const totalOf = (meta: unknown) =>
      productListMetaSchema.parse(meta).pagination.total;
    expect(totalOf(shopWide.meta)).toBeGreaterThan(totalOf(sale.meta));
  });

  it("product detail, availability, related and size guides", async () => {
    expectShape(
      productDetailSchema,
      (await getOk("/catalog/products/oxford-shirt")).data,
    );
    const availability = await getOk(
      "/catalog/products/oxford-shirt/availability",
    );
    expectShape(availabilitySchema, availability.data);
    expect(availabilitySchema.parse(availability.data)).toHaveLength(15);
    const related = await getOk("/catalog/products/oxford-shirt/related", {
      locale: "bn",
    });
    expectShape(productCardListSchema.max(12), related.data);
    expectShape(
      sizeGuideListSchema.length(8),
      (await getOk("/catalog/size-guides")).data,
    );
    expectShape(
      sizeGuideSchema,
      (await getOk("/catalog/size-guides/men-bottoms")).data,
    );
  });
});
