import "server-only";

import { cacheTag } from "next/cache";

import { cacheTags } from "@/lib/cache/cache-tags";
import { settleCacheLife } from "@/lib/cache/settle-cache-life";
import { isSlug } from "@/lib/catalog/is-slug";
import { callDataSource } from "@/lib/data-source/call-data-source";
import { notFoundResult } from "@/lib/data-source/not-found-result";
import { productCardListSchema } from "@/validations/api/catalog/product-card-schema";
import type { ProductCard } from "@/types/api/catalog";
import type { Result } from "@/types/api/result";
import type { Locale } from "@/types/i18n/locale";

// GET /catalog/products/{slug}/related (max 12 cards; prices, so ~60 s like listings).
export async function getRelatedProductsCached(
  slug: string,
  locale: Locale,
): Promise<Result<ProductCard[]>> {
  "use cache";
  if (!isSlug(slug)) {
    settleCacheLife(notFoundResult(), "minutes");
    return notFoundResult();
  }
  cacheTag(cacheTags.listing(), cacheTags.productSlug(slug));
  const result = await callDataSource(
    {
      method: "GET",
      path: `/catalog/products/${slug}/related`,
      query: { locale },
    },
    productCardListSchema,
  );
  settleCacheLife(result, "minutes");
  return result;
}
