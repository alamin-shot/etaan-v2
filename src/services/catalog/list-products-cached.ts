import "server-only";

import { cacheTag } from "next/cache";

import { cacheTags } from "@/lib/cache/cache-tags";
import { settleCacheLife } from "@/lib/cache/settle-cache-life";
import { callDataSourceWithMeta } from "@/lib/data-source/call-data-source-with-meta";
import { productCardListSchema } from "@/validations/api/catalog/product-card-schema";
import { productListMetaSchema } from "@/validations/api/product-list-meta-schema";
import type { ProductCard, ProductListQuery } from "@/types/api/catalog";
import type { ProductListMeta } from "@/types/api/pagination";
import type { Result } from "@/types/api/result";

// GET /catalog/products. Filters arrive as arguments (parsed by the page's params util), never read
// from the request inside the cache (D-067). Cards carry prices: ~60 s like price and stock (D-068).
export async function listProductsCached(
  query: ProductListQuery,
): Promise<Result<ProductCard[], ProductListMeta>> {
  "use cache";
  cacheTag(cacheTags.listing());
  if (query.category) cacheTag(cacheTags.category(query.category));
  const result = await callDataSourceWithMeta(
    { method: "GET", path: "/catalog/products", query },
    productCardListSchema,
    productListMetaSchema,
  );
  if (result.ok) {
    cacheTag(
      ...result.data.flatMap((card) => [
        cacheTags.price(card.id),
        cacheTags.stock(card.id),
      ]),
    );
  }
  settleCacheLife(result, "minutes");
  return result;
}
