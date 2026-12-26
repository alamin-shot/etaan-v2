import { z } from "zod";

import {
  BILLING_LIMITS as MAX,
  STAFF_PAYMENT_WAYS,
} from "@/constants/admin/billing";
import type { BillingErrors } from "@/types/forms/admin-billing";

const taka = (message: string) =>
  z
    .number()
    .nullable()
    .refine((value) => value !== null && value > 0, message);

// Money that came in for one order. Everything but cash has a transaction number.
export const createPaymentFormSchema = (t: BillingErrors) =>
  z
    .object({
      method: z
        .enum([...STAFF_PAYMENT_WAYS, ""])
        .refine((value): boolean => value !== "", t.method),
      amount: taka(t.amount),
      reference: z.string().trim().max(MAX.reference, t.tooLong),
      note: z.string().trim().max(MAX.note, t.tooLong),
    })
    .refine(
      ({ method, reference }) =>
        method === "" || method === "cash" || reference !== "",
      { path: ["reference"], message: t.reference },
    );

// What a courier paid, and for which parcels.
export const createPayoutFormSchema = (t: BillingErrors) =>
  z.object({
    paidAt: z.string().min(1, t.day),
    received: taka(t.amount),
    reference: z
      .string()
      .trim()
      .min(1, t.reference)
      .max(MAX.reference, t.tooLong),
    note: z.string().trim().max(MAX.note, t.tooLong),
    parcels: z
      .array(z.object({ orderId: z.string(), picked: z.boolean() }))
      .refine((parcels) => parcels.some(({ picked }) => picked), t.parcels),
  });

export const createInvoiceSettingsSchema = (t: BillingErrors) =>
  z.object({
    bin: z
      .string()
      .trim()
      .regex(/^(\d{13})?$/, t.bin),
    vatPercent: z
      .string()
      .trim()
      .refine((text) => {
        const value = Number(text);
        const known = /^\d{1,3}(\.\d{1,2})?$/.test(text);
        return text === "" || (known && value > 0 && value <= 100);
      }, t.vat),
  });
