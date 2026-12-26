import { z } from "zod";

import {
  BILLING_LIMITS,
  PAYMENT_DIRECTIONS,
  PAYMENT_WAYS,
  STAFF_PAYMENT_WAYS,
} from "@/constants/admin/billing";
import {
  isoDateTimeSchema,
  moneySchema,
} from "@/validations/api/common-schemas";

const reason = z.string().trim().min(1).max(BILLING_LIMITS.reason);

// One amount that came in or went out (BACKEND-ADMIN §14). Never changed or deleted: a mistake gets
// an opposite entry, which names the first one in `reversalOf`.
export const paymentSchema = z.object({
  id: z.string().min(1).max(120),
  at: isoDateTimeSchema,
  direction: z.enum(PAYMENT_DIRECTIONS),
  method: z.enum(PAYMENT_WAYS),
  amount: moneySchema,
  reference: z.string().nullable(),
  by: z.string(),
  note: z.string().nullable(),
  reversalOf: z.string().nullable(),
});

export const orderBillingSchema = z.object({
  /** From the confirmation on; never used twice. */
  invoiceNumber: z.string().nullable(),
  /** The shop's BIN when the invoice was made; null: none. */
  bin: z.string().nullable(),
  paid: moneySchema,
  toCollect: moneySchema,
  /** Part of the total; null while no VAT is set in Settings. */
  vat: z
    .object({ percent: z.number().positive().max(100), amount: moneySchema })
    .nullable(),
  payments: z.array(paymentSchema),
});

// POST /admin/orders/{id}/payments: money staff already have. Everything but cash needs its number.
export const paymentCreateSchema = z
  .object({
    method: z.enum(STAFF_PAYMENT_WAYS),
    amount: z.int().positive().multipleOf(100),
    reference: z.string().trim().max(BILLING_LIMITS.reference).nullable(),
    note: z.string().trim().max(BILLING_LIMITS.note).nullable(),
    version: z.int().positive(),
  })
  .refine(({ method, reference }) => method === "cash" || !!reference, {
    path: ["reference"],
  });

export const paymentReverseSchema = z.object({
  reason,
  version: z.int().positive(),
});
