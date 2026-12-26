import "server-only";

import { cacheTag } from "next/cache";

import { cacheTags } from "@/lib/cache/cache-tags";
import { settleCacheLife } from "@/lib/cache/settle-cache-life";
import { getOwnPages } from "@/services/content/get-own-pages";
import type { OwnPage } from "@/types/api/content";
import type { Result } from "@/types/api/result";

// Pages staff added, cached, for pages (proxy.ts keeps its own copy in memory).
export async function getOwnPagesCached(): Promise<Result<OwnPage[]>> {
  "use cache";
  cacheTag(cacheTags.sitemap());
  const result = await getOwnPages();
  settleCacheLife(result, "content");
  return result;
}
