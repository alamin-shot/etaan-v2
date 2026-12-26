import "server-only";

import { isModuleOn } from "@/lib/admin/modules/is-module-on";
import { callDataSource } from "@/lib/data-source/call-data-source";
import { shopCollectionsSchema } from "@/validations/api/catalog/collections-schema";
import type { ShopCollection } from "@/types/api/catalog";
import type { Result } from "@/types/api/result";

// The collections customers may open; none while staff have no collections (productTools).
export async function getCollections(): Promise<Result<ShopCollection[]>> {
  if (!isModuleOn("productTools")) {
    return { ok: true, data: [], meta: undefined };
  }
  const result = await callDataSource(
    { method: "GET", path: "/catalog/collections" },
    shopCollectionsSchema,
  );
  return result.ok ? { ...result, data: result.data.items } : result;
}
