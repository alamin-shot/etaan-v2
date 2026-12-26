import { z } from "zod";
import { choiceIdSchema } from "@/validations/api/admin/choice-list-schemas";

import {
  REFUND_METHODS,
  REFUND_STATUSES,
  RETURN_KINDS,
  RETURN_STATUSES,
} from "@/constants/admin/returns";
import { emptyIsUnset, listOf } from "@/validations/api/admin/list-query";
import {
  isoDateTimeSchema,
  moneySchema,
} from "@/validations/api/common-schemas";
import {
  orderIdSchema,
  orderLineSchema,
} from "@/validations/api/orders/order-schemas";

const id = z.string().min(1).max(120);

// GET /admin/returns (BACKEND-ADMIN §6).
export const returnQuerySchema = z.object({
  q: emptyIsUnset(z.string().trim().max(60)),
  status: emptyIsUnset(z.enum(RETURN_STATUSES)),
  page: emptyIsUnset(z.coerce.number().int().min(1).max(10_000)).default(1),
});

export const returnRowSchema = z.object({
  id,
  number: z.string().min(1),
  orderId: orderIdSchema,
  orderNumber: z.string().min(1),
  kind: z.enum(RETURN_KINDS),
  status: z.enum(RETURN_STATUSES),
  createdAt: isoDateTimeSchema,
  customer: z.object({ name: z.string(), phone: z.string() }),
  itemCount: z.int().positive(),
});

export const returnListSchema = listOf(returnRowSchema);

// A refund is a record of money staff sent by hand: no call here sends any.
const refundSchema = z.object({
  amount: moneySchema,
  method: z.enum(REFUND_METHODS),
  number: z.string().nullable(),
  status: z.enum(REFUND_STATUSES),
  requestedBy: z.string(),
  decidedBy: z.string().nullable(),
  reference: z.string().nullable(),
  paidAt: isoDateTimeSchema.nullable(),
});

export const returnSchema = returnRowSchema.extend({
  version: z.int().positive(),
  note: z.string(),
  lines: z.array(
    orderLineSchema
      .pick({ product: true, colour: true, size: true, qty: true })
      .extend({
        lineId: id,
        unitPrice: moneySchema,
        reason: choiceIdSchema,
        restocked: z.boolean().nullable(),
        newSkuId: id.nullish(),
      }),
  ),
  refundable: moneySchema,
  refund: refundSchema.nullable(),
  exchangeOrderId: orderIdSchema.nullable(),
});

// What of an order may still come back.
export const returnableSchema = z.object({
  /** null: not delivered yet. */
  until: isoDateTimeSchema.nullable(),
  lines: z.array(
    z.object({
      lineId: id,
      qty: z.int().nonnegative(),
      exchangeOnly: z.boolean(),
    }),
  ),
});
