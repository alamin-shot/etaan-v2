import "server-only";

import { cacheTag } from "next/cache";

import { cacheTags } from "@/lib/cache/cache-tags";
import { settleCacheLife } from "@/lib/cache/settle-cache-life";
import { isSlug } from "@/lib/catalog/is-slug";
import { callDataSource } from "@/lib/data-source/call-data-source";
import { notFoundResult } from "@/lib/data-source/not-found-result";
import { sizeGuideSchema } from "@/validations/api/catalog/size-guide-schemas";
import type { SizeGuide } from "@/types/api/catalog";
import type { Result } from "@/types/api/result";

// GET /catalog/size-guides/{id} (D-033; opened from the product page, D-140).
export async function getSizeGuideCached(
  id: string,
): Promise<Result<SizeGuide>> {
  "use cache";
  if (!isSlug(id)) {
    settleCacheLife(notFoundResult(), "content");
    return notFoundResult();
  }
  cacheTag(cacheTags.sizeGuide(id));
  const result = await callDataSource(
    { method: "GET", path: `/catalog/size-guides/${id}` },
    sizeGuideSchema,
  );
  settleCacheLife(result, "content");
  return result;
}
