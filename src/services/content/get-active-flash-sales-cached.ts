import "server-only";

import { cacheTag } from "next/cache";

import { cacheTags } from "@/lib/cache/cache-tags";
import { settleCacheLife } from "@/lib/cache/settle-cache-life";
import { callDataSource } from "@/lib/data-source/call-data-source";
import { flashSalesSchema } from "@/validations/api/content/promotions-schemas";
import type { FlashSales } from "@/types/api/promotions";
import type { Result } from "@/types/api/result";
import type { Locale } from "@/types/i18n/locale";

// GET /promotions/flash-sales/active (D-034). Sale start/end invalidates `listing` (Part 7 §9).
export async function getActiveFlashSalesCached(
  locale: Locale,
): Promise<Result<FlashSales>> {
  "use cache";
  cacheTag(cacheTags.listing());
  const result = await callDataSource(
    {
      method: "GET",
      path: "/promotions/flash-sales/active",
      query: { locale },
    },
    flashSalesSchema,
  );
  settleCacheLife(result, "minutes");
  return result;
}
