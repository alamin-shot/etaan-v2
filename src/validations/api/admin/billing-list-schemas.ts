import { z } from "zod";

import { PAYMENT_DIRECTIONS, PAYMENT_WAYS } from "@/constants/admin/billing";
import { paymentSchema } from "@/validations/api/admin/billing-schemas";
import { emptyIsUnset, listOf } from "@/validations/api/admin/list-query";
import {
  isoDateTimeSchema,
  moneySchema,
} from "@/validations/api/common-schemas";
import { orderIdSchema } from "@/validations/api/orders/order-schemas";

const q = emptyIsUnset(z.string().trim().max(60));
const day = emptyIsUnset(z.iso.date());
const page = emptyIsUnset(z.coerce.number().int().min(1).max(10_000)).default(
  1,
);
const orderRef = z.object({ id: orderIdSchema, number: z.string() });

// GET /admin/billing/summary (BACKEND-ADMIN §14).
export const billingSummarySchema = z.object({
  /** Orders on their way or not sent yet: what customers still pay. */
  toCollect: moneySchema,
  /** Delivered, collected, not paid out to the shop yet. */
  withCouriers: moneySchema,
  advances: moneySchema,
  refundsDue: moneySchema,
  couriers: z.array(
    z.object({
      courier: z.string().min(1).max(60),
      name: z.string(),
      parcels: z.int().nonnegative(),
      amount: moneySchema,
      oldestAt: isoDateTimeSchema,
    }),
  ),
});

// GET /admin/payments: every amount that came in or went out.
export const paymentQuerySchema = z.object({
  q,
  method: emptyIsUnset(z.enum(PAYMENT_WAYS)),
  direction: emptyIsUnset(z.enum(PAYMENT_DIRECTIONS)),
  from: day,
  to: day,
  page,
});

export const paymentRowSchema = paymentSchema.extend({
  order: orderRef.nullable(),
});
export const paymentListSchema = listOf(paymentRowSchema);

export const paymentExportQuerySchema = paymentQuerySchema.omit({ page: true });
export const paymentExportSchema = z.object({
  items: z.array(paymentRowSchema).max(5000),
});

// GET /admin/invoices: one per confirmed order, numbered without gaps.
export const invoiceQuerySchema = z.object({ q, from: day, to: day, page });
export const invoiceListSchema = listOf(
  z.object({
    number: z.string().min(1),
    issuedAt: isoDateTimeSchema,
    order: orderRef,
    customer: z.string(),
    total: moneySchema,
    vat: moneySchema.nullable(),
  }),
);
