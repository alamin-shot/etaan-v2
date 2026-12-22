import "server-only";

import { cacheTag } from "next/cache";

import { cacheTags } from "@/lib/cache/cache-tags";
import { settleCacheLife } from "@/lib/cache/settle-cache-life";
import { callDataSource } from "@/lib/data-source/call-data-source";
import { homeContentSchema } from "@/validations/api/content/home-schema";
import type { HomeContent } from "@/types/api/content";
import type { Result } from "@/types/api/result";

// GET /content/home: section list (D-139). Rails load their products with listProductsCached.
export async function getHomeCached(): Promise<Result<HomeContent>> {
  "use cache";
  cacheTag(cacheTags.home());
  const result = await callDataSource(
    { method: "GET", path: "/content/home" },
    homeContentSchema,
  );
  settleCacheLife(result, "content");
  return result;
}
