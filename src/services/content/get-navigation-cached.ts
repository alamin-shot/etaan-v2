import "server-only";

import { cacheTag } from "next/cache";

import { cacheTags } from "@/lib/cache/cache-tags";
import { settleCacheLife } from "@/lib/cache/settle-cache-life";
import { callDataSource } from "@/lib/data-source/call-data-source";
import { navigationSchema } from "@/validations/api/content/navigation-schema";
import type { Navigation } from "@/types/api/content";
import type { Result } from "@/types/api/result";
import type { Locale } from "@/types/i18n/locale";

// Public, cacheable read (D-011, Part 1 §4). `locale` is an argument: no request data inside the cache.
export async function getNavigationCached(
  locale: Locale,
): Promise<Result<Navigation>> {
  "use cache";
  cacheTag(cacheTags.nav(), cacheTags.announcement());
  const result = await callDataSource(
    { method: "GET", path: "/content/navigation", query: { locale } },
    navigationSchema,
  );
  settleCacheLife(result, "hours");
  return result;
}
