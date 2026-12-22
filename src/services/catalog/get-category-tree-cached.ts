import "server-only";

import { cacheTag } from "next/cache";

import { cacheTags } from "@/lib/cache/cache-tags";
import { settleCacheLife } from "@/lib/cache/settle-cache-life";
import { getCategoryTree } from "@/services/catalog/get-category-tree";
import type { CategoryTree } from "@/types/api/catalog";
import type { Result } from "@/types/api/result";

// The category tree (public, cached; category edits invalidate `listing`, renames `nav`).
export async function getCategoryTreeCached(): Promise<Result<CategoryTree>> {
  "use cache";
  cacheTag(cacheTags.categoryIndex(), cacheTags.listing(), cacheTags.nav());
  const result = await getCategoryTree();
  settleCacheLife(result, "content");
  return result;
}
