import "server-only";

import { cacheTag } from "next/cache";

import { cacheTags } from "@/lib/cache/cache-tags";
import { settleCacheLife } from "@/lib/cache/settle-cache-life";
import { callDataSource } from "@/lib/data-source/call-data-source";
import { publicPageSeoSchema } from "@/validations/api/admin/page-seo-schemas";
import type { PublicPageSeo } from "@/types/api/admin/page-seo";
import type { Result } from "@/types/api/result";

// GET /content/page-seo (L4, D-278): every page's own search text in one public, cached read.
// An admin save refreshes the tag in the background.
export async function getPageSeoCached(): Promise<Result<PublicPageSeo>> {
  "use cache";
  cacheTag(cacheTags.pageSeo());
  const result = await callDataSource(
    { method: "GET", path: "/content/page-seo" },
    publicPageSeoSchema,
  );
  settleCacheLife(result, "content");
  return result;
}
