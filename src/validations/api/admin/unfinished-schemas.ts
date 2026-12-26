import { z } from "zod";

import {
  CHECKOUT_RESULTS,
  CHECKOUT_STAFF_RESULTS,
} from "@/constants/admin/delivery";
import { emptyIsUnset, listOf } from "@/validations/api/admin/list-query";
import { addressSchema } from "@/validations/api/checkout/address-schema";
import {
  isoDateTimeSchema,
  moneySchema,
} from "@/validations/api/common-schemas";
import { orderLineSchema } from "@/validations/api/orders/order-schemas";

// GET /admin/unfinished-checkouts (BACKEND-ADMIN §15): checkouts with a phone number, older than an
// hour and younger than 7 days, that became no order. The backend deletes them after that.
export const unfinishedQuerySchema = z.object({
  q: emptyIsUnset(z.string().trim().max(60)),
  result: emptyIsUnset(z.enum(CHECKOUT_RESULTS)),
  page: emptyIsUnset(z.coerce.number().int().min(1).max(10_000)).default(1),
});

export const unfinishedSchema = z.object({
  id: z.string().regex(/^[a-zA-Z0-9_-]{1,120}$/),
  at: isoDateTimeSchema,
  address: addressSchema,
  lines: z.array(orderLineSchema),
  total: moneySchema,
  result: z.enum(CHECKOUT_RESULTS),
  /** Who called last. */
  by: z.string().nullable(),
  version: z.int().positive(),
});
export const unfinishedListSchema = listOf(unfinishedSchema);

export const unfinishedResultSchema = z.object({
  result: z.enum(CHECKOUT_STAFF_RESULTS),
  version: z.int().positive(),
});
