import "server-only";

import { cacheTag } from "next/cache";

import { cacheTags } from "@/lib/cache/cache-tags";
import { settleCacheLife } from "@/lib/cache/settle-cache-life";
import { isSlug } from "@/lib/catalog/is-slug";
import { callDataSource } from "@/lib/data-source/call-data-source";
import { notFoundResult } from "@/lib/data-source/not-found-result";
import { contentPageSchema } from "@/validations/api/content/content-page-schema";
import type { ContentPage } from "@/types/api/content";
import type { Result } from "@/types/api/result";
import type { Locale } from "@/types/i18n/locale";

// GET /content/pages/{slug}: structured blocks, no HTML (§14.4).
export async function getContentPageCached(
  slug: string,
  locale: Locale,
): Promise<Result<ContentPage>> {
  "use cache";
  if (!isSlug(slug)) {
    settleCacheLife(notFoundResult(), "hours");
    return notFoundResult();
  }
  cacheTag(cacheTags.page(slug));
  const result = await callDataSource(
    { method: "GET", path: `/content/pages/${slug}`, query: { locale } },
    contentPageSchema,
  );
  settleCacheLife(result, "hours");
  return result;
}
