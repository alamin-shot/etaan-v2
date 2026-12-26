import "server-only";

import { cacheTag } from "next/cache";

import { cacheTags } from "@/lib/cache/cache-tags";
import { settleCacheLife } from "@/lib/cache/settle-cache-life";
import { getCollections } from "@/services/catalog/get-collections";
import type { ShopCollection } from "@/types/api/catalog";
import type { Result } from "@/types/api/result";

// The same list for pages; saving a collection refreshes the listing tag.
export async function getCollectionsCached(): Promise<
  Result<ShopCollection[]>
> {
  "use cache";
  cacheTag(cacheTags.listing());
  const result = await getCollections();
  settleCacheLife(result, "content");
  return result;
}
