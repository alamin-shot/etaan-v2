import "server-only";

import { cacheTag } from "next/cache";

import { cacheTags } from "@/lib/cache/cache-tags";
import { settleCacheLife } from "@/lib/cache/settle-cache-life";
import { callDataSource } from "@/lib/data-source/call-data-source";
import { promoBannersSchema } from "@/validations/api/content/promotions-schemas";
import type { PromoBanners } from "@/types/api/promotions";
import type { Result } from "@/types/api/result";

// GET /promotions/banners/active (plan 27). Saving a code refreshes `home`.
export async function getPromoBannersCached(): Promise<Result<PromoBanners>> {
  "use cache";
  cacheTag(cacheTags.home());
  const result = await callDataSource(
    { method: "GET", path: "/promotions/banners/active" },
    promoBannersSchema,
  );
  settleCacheLife(result, "minutes");
  return result;
}
