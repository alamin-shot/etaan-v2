import "server-only";

import { availabilitySchema } from "@/validations/api/catalog/availability-schema";
import {
  categoryPageSchema,
  categoryTreeSchema,
} from "@/validations/api/catalog/category-schemas";
import { productCardListSchema } from "@/validations/api/catalog/product-card-schema";
import { productDetailSchema } from "@/validations/api/catalog/product-detail-schema";
import {
  sizeGuideListSchema,
  sizeGuideSchema,
} from "@/validations/api/catalog/size-guide-schemas";
import { contentPageSchema } from "@/validations/api/content/content-page-schema";
import { homeContentSchema } from "@/validations/api/content/home-schema";
import { navigationSchema } from "@/validations/api/content/navigation-schema";
import {
  deliveryZonesSchema,
  flashSalesSchema,
  serverTimeSchema,
} from "@/validations/api/content/promotions-schemas";
import { productListMetaSchema } from "@/validations/api/product-list-meta-schema";
import { suggestResultSchema } from "@/validations/api/search/search-schemas";
import type { PublicReadRoute } from "@/types/api-proxy/routes";

// GET endpoints the browser may call through /api in M3. Anything else is 404 until its
// milestone adds it (cart M5, auth M5, checkout M6 …). Writes have their own handlers.
export const PUBLIC_READ_ROUTES: PublicReadRoute[] = [
  { pattern: "/catalog/categories", data: categoryTreeSchema },
  { pattern: "/catalog/categories/*path", data: categoryPageSchema },
  {
    pattern: "/catalog/products",
    data: productCardListSchema,
    meta: productListMetaSchema,
  },
  { pattern: "/catalog/products/:slug", data: productDetailSchema },
  { pattern: "/catalog/products/:slug/availability", data: availabilitySchema },
  { pattern: "/catalog/products/:slug/related", data: productCardListSchema },
  { pattern: "/catalog/size-guides", data: sizeGuideListSchema },
  { pattern: "/catalog/size-guides/:id", data: sizeGuideSchema },
  {
    pattern: "/search",
    data: productCardListSchema,
    meta: productListMetaSchema,
    limit: "search",
  },
  { pattern: "/search/suggest", data: suggestResultSchema, limit: "search" },
  { pattern: "/content/navigation", data: navigationSchema },
  { pattern: "/content/home", data: homeContentSchema },
  { pattern: "/content/pages/:slug", data: contentPageSchema },
  { pattern: "/promotions/flash-sales/active", data: flashSalesSchema },
  { pattern: "/time", data: serverTimeSchema },
  { pattern: "/delivery/zones", data: deliveryZonesSchema },
];
