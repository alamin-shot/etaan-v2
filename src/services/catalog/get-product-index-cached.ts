import "server-only";

import { cacheTag } from "next/cache";

import { cacheTags } from "@/lib/cache/cache-tags";
import { settleCacheLife } from "@/lib/cache/settle-cache-life";
import { getProductIndex } from "@/services/catalog/get-product-index";
import type { ProductIndex } from "@/types/api/catalog";
import type { Result } from "@/types/api/result";

// Which products exist (D-219), cached. Create, publish, archive and slug changes
// invalidate `product-index`.
export async function getProductIndexCached(): Promise<Result<ProductIndex>> {
  "use cache";
  cacheTag(cacheTags.productIndex());
  const result = await getProductIndex();
  settleCacheLife(result, "content");
  return result;
}
