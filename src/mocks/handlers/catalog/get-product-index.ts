import { MOCK_PRODUCTS } from "@/mocks/data/catalog/products";
import { ok } from "@/mocks/helpers/respond";
import type { MockHandler } from "@/types/mocks/handler";

// GET /catalog/product-index (D-219)
export const getProductIndex: MockHandler = () =>
  ok(
    MOCK_PRODUCTS.map((product) => ({
      slug: product.slug,
      updatedAt: product.publishedAt,
    })),
  );
