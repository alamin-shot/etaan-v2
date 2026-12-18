import { loadCatalog } from "@/mocks/catalog/load-catalog";
import { ok } from "@/mocks/helpers/respond";
import type { MockHandler } from "@/types/mocks/handler";

// GET /catalog/product-index (D-219)
export const getProductIndex: MockHandler = async (_request, { store }) =>
  ok(
    (await loadCatalog(store)).products.map((product) => ({
      slug: product.slug,
      updatedAt: product.publishedAt,
    })),
  );
