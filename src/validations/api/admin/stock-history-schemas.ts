import { z } from "zod";

import {
  PURCHASE_LIMITS as MAX,
  STOCK_REASONS,
} from "@/constants/admin/purchasing";
import { emptyIsUnset, listOf } from "@/validations/api/admin/list-query";
import { skuNameSchema } from "@/validations/api/admin/purchase-schemas";
import { isoDateTimeSchema } from "@/validations/api/common-schemas";
import { orderIdSchema } from "@/validations/api/orders/order-schemas";

const count = z.int().nonnegative().max(100_000);
const day = emptyIsUnset(z.iso.date());

export const stockHistoryQuerySchema = z.object({
  q: emptyIsUnset(z.string().trim().max(60)),
  reason: emptyIsUnset(z.enum(STOCK_REASONS)),
  from: day,
  to: day,
  page: emptyIsUnset(z.coerce.number().int().min(1).max(10_000)).default(1),
});

// GET /admin/stock/history (BACKEND-ADMIN §16), newest first.
export const stockHistorySchema = listOf(
  z.object({
    id: z.string().min(1),
    at: isoDateTimeSchema,
    item: skuNameSchema.extend({ productId: z.string().min(1) }),
    change: z.int(),
    left: count,
    reason: z.enum(STOCK_REASONS),
    /** null: the shop itself (an order by a customer). */
    by: z.string().nullable(),
    order: z.object({ id: orderIdSchema, number: z.string() }).nullable(),
    note: z.string().nullable(),
  }),
);

// POST /admin/stock/count: `expected` is what the page showed. When the stock is another one by now,
// nothing is saved (STOCK_CHANGED).
export const stockCountSchema = z.object({
  lines: z
    .array(
      z.object({
        skuId: skuNameSchema.shape.skuId,
        expected: count,
        counted: count,
      }),
    )
    .min(1)
    .max(MAX.lines),
  note: z.string().trim().max(MAX.note),
});

export const stockCountResultSchema = z.object({ corrected: count });

// GET and PUT /admin/products/{id}/cost: Owner and Admin only.
export const productCostSchema = z.object({
  /** Poisha per piece; null: not known yet. */
  cost: z.int().nonnegative().nullable(),
});
