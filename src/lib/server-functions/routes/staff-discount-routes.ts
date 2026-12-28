import "server-only";

import { z } from "zod";

import { cacheTags } from "@/lib/cache/cache-tags";
import { moduleWrite } from "@/lib/server-functions/routes/module-write";
import {
  discountSchema,
  discountUpdateSchema,
  discountWriteSchema,
} from "@/validations/api/admin/discount-schemas";
import {
  flashSaleSchema,
  flashSaleUpdateSchema,
  flashSaleWriteSchema,
} from "@/validations/api/admin/flash-sale-schemas";
import type { FlashSale } from "@/types/api/admin/discounts";
import type { ServerRoute } from "@/types/server-functions/server-call";

const code = {
  module: "discounts",
  result: discountSchema,
  // A code's picture is on the home page (plan 27).
  tags: () => [cacheTags.home()],
} as const;
const sale = {
  module: "discounts",
  result: flashSaleSchema,
  // The countdown on the home page and the prices of these products.
  tags: ({ items }: FlashSale) => [
    cacheTags.listing(),
    cacheTags.home(),
    ...items.map(({ productId }) => cacheTags.price(productId)),
  ],
} as const;
const gone = {
  module: "discounts",
  method: "DELETE",
  result: z.undefined(),
} as const;

// Discount codes and flash sales (BACKEND-ADMIN §§7–8).
export const STAFF_DISCOUNT_ROUTES: readonly ServerRoute[] = [
  moduleWrite({
    ...code,
    method: "POST",
    pattern: "/discounts",
    permission: "promotions.create",
    body: discountWriteSchema,
    keyed: true,
  }),
  moduleWrite({
    ...code,
    method: "PATCH",
    pattern: "/discounts/:id",
    permission: "promotions.edit",
    body: discountUpdateSchema,
  }),
  moduleWrite({
    ...gone,
    pattern: "/discounts/:id",
    permission: "promotions.delete",
  }),
  moduleWrite({
    ...sale,
    method: "POST",
    pattern: "/flash-sales",
    permission: "promotions.create",
    body: flashSaleWriteSchema,
    keyed: true,
  }),
  moduleWrite({
    ...sale,
    method: "PATCH",
    pattern: "/flash-sales/:id",
    permission: "promotions.edit",
    body: flashSaleUpdateSchema,
  }),
  moduleWrite({
    ...sale,
    method: "POST",
    pattern: "/flash-sales/:id/end",
    permission: "promotions.edit",
  }),
  moduleWrite({
    ...gone,
    pattern: "/flash-sales/:id",
    permission: "promotions.delete",
  }),
];
