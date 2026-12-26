import "server-only";

import { cacheTag } from "next/cache";

import { siteConfig } from "@/config/site/site";
import { EMPTY_STORE } from "@/constants/content/empty-store";
import { isModuleOn } from "@/lib/admin/modules/is-module-on";
import { cacheTags } from "@/lib/cache/cache-tags";
import { settleCacheLife } from "@/lib/cache/settle-cache-life";
import { callDataSource } from "@/lib/data-source/call-data-source";
import { storeSchema } from "@/validations/api/admin/settings-schemas";
import type { StoreDetails } from "@/types/api/admin/settings";
import type { Result } from "@/types/api/result";

// GET /content/store, the shop's own details.
async function getStoreCached(): Promise<Result<StoreDetails>> {
  "use cache";
  cacheTag(cacheTags.settings("store"));
  const result = await callDataSource(
    { method: "GET", path: "/content/store" },
    storeSchema,
  );
  settleCacheLife(result, "content");
  return result;
}

// The shop's details as staff saved them; our own values while the settings part is off, or
// when the backend can't answer.
export async function getStoreDetails(): Promise<StoreDetails> {
  const { name, supportPhone } = siteConfig;
  const fallback = { ...EMPTY_STORE, name, phone: supportPhone ?? "" };
  if (!isModuleOn("settings")) return fallback;
  const result = await getStoreCached();
  return result.ok ? result.data : fallback;
}
