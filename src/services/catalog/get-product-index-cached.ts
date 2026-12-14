import "server-only";

import { cacheTag } from "next/cache";

import { cacheTags } from "@/lib/cache/cache-tags";
import { settleCacheLife } from "@/lib/cache/settle-cache-life";
import { callDataSource } from "@/lib/data-source/call-data-source";
import { productIndexSchema } from "@/validations/api/catalog/product-index-schema";
import type { ProductIndex } from "@/types/api/catalog";
import type { Result } from "@/types/api/result";

// GET /catalog/product-index: which products exist (D-219). Create, publish, archive and slug changes
// invalidate `product-index`.
export async function getProductIndexCached(): Promise<Result<ProductIndex>> {
  "use cache";
  cacheTag(cacheTags.productIndex());
  const result = await callDataSource(
    { method: "GET", path: "/catalog/product-index" },
    productIndexSchema,
  );
  settleCacheLife(result, "hours");
  return result;
}
