import type { z } from "zod";

import type {
  deliveryZonesSchema,
  flashSalesSchema,
  promoBannersSchema,
  serverTimeSchema,
} from "@/validations/api/content/promotions-schemas";

export type FlashSales = z.infer<typeof flashSalesSchema>;
export type FlashSale = FlashSales[number];
export type PromoBanners = z.infer<typeof promoBannersSchema>;
export type ServerTime = z.infer<typeof serverTimeSchema>;
export type DeliveryZones = z.infer<typeof deliveryZonesSchema>;
