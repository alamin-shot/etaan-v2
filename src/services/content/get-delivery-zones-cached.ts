import "server-only";

import { cacheTag } from "next/cache";

import { cacheTags } from "@/lib/cache/cache-tags";
import { settleCacheLife } from "@/lib/cache/settle-cache-life";
import { callDataSource } from "@/lib/data-source/call-data-source";
import { deliveryZonesSchema } from "@/validations/api/content/promotions-schemas";
import type { DeliveryZones } from "@/types/api/promotions";
import type { Result } from "@/types/api/result";
import type { Locale } from "@/types/i18n/locale";

// GET /delivery/zones: fees and the free-shipping threshold (D-048), a shop setting (Part 7 §9).
export async function getDeliveryZonesCached(
  locale: Locale,
): Promise<Result<DeliveryZones>> {
  "use cache";
  cacheTag(cacheTags.settings("delivery"));
  const result = await callDataSource(
    { method: "GET", path: "/delivery/zones", query: { locale } },
    deliveryZonesSchema,
  );
  settleCacheLife(result, "hours");
  return result;
}
