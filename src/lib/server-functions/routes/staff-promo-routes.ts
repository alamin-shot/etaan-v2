import "server-only";

import { moduleRead } from "@/lib/server-functions/routes/module-read";
import {
  saleProductsQuerySchema,
  saleProductsSchema,
} from "@/validations/api/admin/promo-extra-schemas";
import type { ServerRoute } from "@/types/server-functions/server-call";

// Every product of a category, for a flash sale (plan 27).
export const STAFF_PROMO_ROUTES: readonly ServerRoute[] = [
  moduleRead({
    module: "promoTools",
    pattern: "/promotions/category-products",
    permission: "promotions.view",
    query: saleProductsQuerySchema,
    result: saleProductsSchema,
  }),
];
