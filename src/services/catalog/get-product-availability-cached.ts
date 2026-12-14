import "server-only";

import { cacheTag } from "next/cache";

import { cacheTags } from "@/lib/cache/cache-tags";
import { settleCacheLife } from "@/lib/cache/settle-cache-life";
import { isSlug } from "@/lib/catalog/is-slug";
import { callDataSource } from "@/lib/data-source/call-data-source";
import { notFoundResult } from "@/lib/data-source/not-found-result";
import { availabilitySchema } from "@/validations/api/catalog/availability-schema";
import type { Availability } from "@/types/api/catalog";
import type { Result } from "@/types/api/result";

// GET /catalog/products/{slug}/availability: price + stock per SKU, ~60 s (D-068). `productId`
// comes from the product detail, so price and stock edits can invalidate by id (Part 7 §9).
export async function getProductAvailabilityCached(
  slug: string,
  productId: string,
): Promise<Result<Availability>> {
  "use cache";
  if (!isSlug(slug)) {
    settleCacheLife(notFoundResult(), "minutes");
    return notFoundResult();
  }
  cacheTag(
    cacheTags.productSlug(slug),
    cacheTags.price(productId),
    cacheTags.stock(productId),
  );
  const result = await callDataSource(
    { method: "GET", path: `/catalog/products/${slug}/availability` },
    availabilitySchema,
  );
  settleCacheLife(result, "minutes");
  return result;
}
