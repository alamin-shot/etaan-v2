import "server-only";

import { callDataSourceWithMeta } from "@/lib/data-source/call-data-source-with-meta";
import { productCardListSchema } from "@/validations/api/catalog/product-card-schema";
import { productListMetaSchema } from "@/validations/api/product-list-meta-schema";
import type { ProductCard } from "@/types/api/catalog";
import type { ProductListMeta } from "@/types/api/pagination";
import type { Result } from "@/types/api/result";
import type { SearchQuery } from "@/types/api/search";

// GET /search: not cached (dynamic hole inside <Suspense>, D-067). Meta has pagination + facets.
export async function searchProducts(
  query: SearchQuery,
): Promise<Result<ProductCard[], ProductListMeta>> {
  return callDataSourceWithMeta(
    { method: "GET", path: "/search", query },
    productCardListSchema,
    productListMetaSchema,
  );
}
