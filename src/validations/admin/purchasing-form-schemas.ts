import { z } from "zod";

import { PURCHASE_LIMITS as MAX } from "@/constants/admin/purchasing";
import type { PurchasingErrors } from "@/types/forms/admin-purchasing";

export const whole = (min: number, max: number, message: string) =>
  z.string().refine((text) => {
    const value = Number(text);
    return /^\d{1,6}$/.test(text) && value >= min && value <= max;
  }, message);

const money = (message: string) =>
  z
    .number()
    .nullable()
    .refine((value): boolean => value !== null, message);

// One colour and size in a purchase or a count: `qty` as typed.
export const line = (
  qty: z.ZodString,
  cost: z.ZodType<number | null, number | null>,
) =>
  z.object({
    skuId: z.string(),
    name: z.string(),
    options: z.string(),
    image: z.string().nullable(),
    stock: z.number(),
    qty,
    cost,
  });

export const createPurchaseFormSchema = (t: PurchasingErrors) =>
  z.object({
    supplierId: z.string().min(1, t.supplier),
    date: z.string().min(1, t.date),
    extraCost: z.number().nullable(),
    note: z.string().trim().max(MAX.note, t.tooLong),
    lines: z
      .array(line(whole(1, MAX.pieces, t.qty), money(t.cost)))
      .min(1, t.lines)
      .max(MAX.lines),
  });

export const createCountFormSchema = (t: PurchasingErrors) =>
  z.object({
    note: z.string().trim().max(MAX.note, t.tooLong),
    lines: z
      .array(line(whole(0, 100_000, t.counted), z.number().nullable()))
      .min(1, t.lines)
      .max(MAX.lines),
  });

export const createCostFormSchema = (t: PurchasingErrors) =>
  z.object({ cost: money(t.cost) });

export const createSupplierFormSchema = (t: PurchasingErrors) => {
  const text = (max: number) => z.string().trim().max(max, t.tooLong);
  return z.object({
    name: text(MAX.name).min(1, t.name),
    phone: text(MAX.phone),
    email: z.email(t.email).or(z.literal("")),
    address: text(MAX.address),
    note: text(MAX.note),
    active: z.boolean(),
  });
};
