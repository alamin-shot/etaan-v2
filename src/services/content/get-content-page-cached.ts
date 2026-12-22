import "server-only";

import { cacheTag } from "next/cache";

import { cacheTags } from "@/lib/cache/cache-tags";
import { settleCacheLife } from "@/lib/cache/settle-cache-life";
import { isSlug } from "@/lib/catalog/is-slug";
import { notFoundResult } from "@/lib/data-source/not-found-result";
import { getContentPage } from "@/services/content/get-content-page";
import type { ContentPage } from "@/types/api/content";
import type { Result } from "@/types/api/result";

// One content page, cached.
export async function getContentPageCached(
  slug: string,
): Promise<Result<ContentPage>> {
  "use cache";
  if (!isSlug(slug)) {
    settleCacheLife(notFoundResult(), "content");
    return notFoundResult();
  }
  cacheTag(cacheTags.page(slug));
  const result = await getContentPage(slug);
  settleCacheLife(result, "content");
  return result;
}
