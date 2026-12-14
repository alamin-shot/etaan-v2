import "server-only";

import { cacheTag } from "next/cache";

import { cacheTags } from "@/lib/cache/cache-tags";
import { settleCacheLife } from "@/lib/cache/settle-cache-life";
import { isAudience } from "@/lib/catalog/is-audience";
import { isCategoryPath } from "@/lib/catalog/is-slug";
import { callDataSource } from "@/lib/data-source/call-data-source";
import { notFoundResult } from "@/lib/data-source/not-found-result";
import { categoryPageSchema } from "@/validations/api/catalog/category-schemas";
import type { CategoryPage } from "@/types/api/catalog";
import type { Result } from "@/types/api/result";
import type { Locale } from "@/types/i18n/locale";

// GET /catalog/categories/{path} ("men/shirts"): category, breadcrumbs, facets; landing content on audiences.
export async function getCategoryCached(
  path: string,
  locale: Locale,
): Promise<Result<CategoryPage>> {
  "use cache";
  if (!isCategoryPath(path)) {
    settleCacheLife(notFoundResult(), "hours");
    return notFoundResult();
  }
  cacheTag(
    cacheTags.listing(),
    cacheTags.category(path),
    cacheTags.facets(path),
  );
  if (isAudience(path)) cacheTag(cacheTags.landing(path));
  const result = await callDataSource(
    { method: "GET", path: `/catalog/categories/${path}`, query: { locale } },
    categoryPageSchema,
  );
  settleCacheLife(result, "hours");
  return result;
}
