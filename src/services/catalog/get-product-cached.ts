import "server-only";

import { cacheTag } from "next/cache";

import { cacheTags } from "@/lib/cache/cache-tags";
import { settleCacheLife } from "@/lib/cache/settle-cache-life";
import { isSlug } from "@/lib/catalog/is-slug";
import { callDataSource } from "@/lib/data-source/call-data-source";
import { notFoundResult } from "@/lib/data-source/not-found-result";
import { productDetailSchema } from "@/validations/api/catalog/product-detail-schema";
import type { ProductDetail } from "@/types/api/catalog";
import type { Result } from "@/types/api/result";
import type { Locale } from "@/types/i18n/locale";

// GET /catalog/products/{slug}: text, images, options. Price and stock: getProductAvailabilityCached.
export async function getProductCached(
  slug: string,
  locale: Locale,
): Promise<Result<ProductDetail>> {
  "use cache";
  if (!isSlug(slug)) {
    settleCacheLife(notFoundResult(), "hours");
    return notFoundResult();
  }
  cacheTag(cacheTags.productSlug(slug));
  const result = await callDataSource(
    { method: "GET", path: `/catalog/products/${slug}`, query: { locale } },
    productDetailSchema,
  );
  if (result.ok) cacheTag(cacheTags.product(result.data.id));
  settleCacheLife(result, "hours");
  return result;
}
