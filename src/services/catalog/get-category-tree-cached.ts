import "server-only";

import { cacheTag } from "next/cache";

import { cacheTags } from "@/lib/cache/cache-tags";
import { settleCacheLife } from "@/lib/cache/settle-cache-life";
import { callDataSource } from "@/lib/data-source/call-data-source";
import { categoryTreeSchema } from "@/validations/api/catalog/category-schemas";
import type { CategoryTree } from "@/types/api/catalog";
import type { Result } from "@/types/api/result";
import type { Locale } from "@/types/i18n/locale";

// GET /catalog/categories (public, cached; category edits invalidate `listing`, renames `nav`).
export async function getCategoryTreeCached(
  locale: Locale,
): Promise<Result<CategoryTree>> {
  "use cache";
  cacheTag(cacheTags.categoryIndex(), cacheTags.listing(), cacheTags.nav());
  const result = await callDataSource(
    { method: "GET", path: "/catalog/categories", query: { locale } },
    categoryTreeSchema,
  );
  settleCacheLife(result, "hours");
  return result;
}
