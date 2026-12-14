import "server-only";

import { cacheTag } from "next/cache";

import { cacheTags } from "@/lib/cache/cache-tags";
import { settleCacheLife } from "@/lib/cache/settle-cache-life";
import { callDataSource } from "@/lib/data-source/call-data-source";
import { sizeGuideListSchema } from "@/validations/api/catalog/size-guide-schemas";
import type { SizeGuideList } from "@/types/api/catalog";
import type { Result } from "@/types/api/result";
import type { Locale } from "@/types/i18n/locale";

// GET /catalog/size-guides: the list for the indexable /size-guide page (D-140).
export async function listSizeGuidesCached(
  locale: Locale,
): Promise<Result<SizeGuideList>> {
  "use cache";
  cacheTag(cacheTags.sizeGuidePage());
  const result = await callDataSource(
    { method: "GET", path: "/catalog/size-guides", query: { locale } },
    sizeGuideListSchema,
  );
  settleCacheLife(result, "hours");
  return result;
}
