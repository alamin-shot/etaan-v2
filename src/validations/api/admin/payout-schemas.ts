import { z } from "zod";

import { BILLING_LIMITS, PAYOUT_STATUSES } from "@/constants/admin/billing";
import { emptyIsUnset, listOf } from "@/validations/api/admin/list-query";
import {
  isoDateTimeSchema,
  moneySchema,
} from "@/validations/api/common-schemas";
import { orderIdSchema } from "@/validations/api/orders/order-schemas";

const courier = z.string().regex(/^[a-zA-Z0-9_-]{1,60}$/);
const reference = z.string().trim().max(BILLING_LIMITS.reference);
const note = z.string().trim().max(BILLING_LIMITS.note);

export const payoutQuerySchema = z.object({
  courier: emptyIsUnset(courier),
  status: emptyIsUnset(z.enum(PAYOUT_STATUSES)),
  page: emptyIsUnset(z.coerce.number().int().min(1).max(10_000)).default(1),
});

export const payoutCourierSchema = z.object({ courier: emptyIsUnset(courier) });

// What a courier paid at once for several parcels (BACKEND-ADMIN §14). expected = cash − fees.
export const payoutRowSchema = z.object({
  id: z.string().min(1).max(120),
  courier,
  name: z.string(),
  paidAt: z.iso.date(),
  reference: z.string(),
  parcels: z.int().positive(),
  expected: moneySchema,
  received: moneySchema,
  status: z.enum(PAYOUT_STATUSES),
});
export const payoutListSchema = listOf(payoutRowSchema);

export const payoutParcelSchema = z.object({
  orderId: orderIdSchema,
  number: z.string(),
  trackingNumber: z.string().nullable(),
  deliveredAt: isoDateTimeSchema,
  cash: moneySchema,
  fee: moneySchema,
});

export const openParcelsSchema = z.object({
  items: z.array(payoutParcelSchema).max(BILLING_LIMITS.parcels),
});

export const payoutSchema = payoutRowSchema.omit({ parcels: true }).extend({
  version: z.int().positive(),
  note: z.string(),
  explanation: z.string().nullable(),
  parcels: z.array(payoutParcelSchema),
});

export const payoutCreateSchema = z.object({
  courier,
  paidAt: z.iso.date(),
  reference: reference.min(1),
  received: z.int().nonnegative(),
  orderIds: z.array(orderIdSchema).min(1).max(BILLING_LIMITS.parcels),
  note,
});

export const payoutExplainSchema = z.object({
  reason: z.string().trim().min(1).max(BILLING_LIMITS.reason),
  version: z.int().positive(),
});
