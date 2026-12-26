import { z } from "zod";

import { PURCHASE_LIMITS as MAX } from "@/constants/admin/purchasing";
import { emptyIsUnset, listOf } from "@/validations/api/admin/list-query";
import { purchaseRowSchema } from "@/validations/api/admin/purchase-schemas";
import {
  isoDateTimeSchema,
  moneySchema,
} from "@/validations/api/common-schemas";

const text = (max: number) => z.string().trim().max(max);
const version = z.int().positive();

export const supplierQuerySchema = z.object({
  q: emptyIsUnset(text(60)),
  page: emptyIsUnset(z.coerce.number().int().min(1).max(10_000)).default(1),
});

export const supplierWriteSchema = z.object({
  name: text(MAX.name).min(1),
  phone: text(MAX.phone),
  email: z.email().max(254).or(z.literal("")),
  address: text(MAX.address),
  note: text(MAX.note),
  active: z.boolean(),
});
export const supplierUpdateSchema = supplierWriteSchema.extend({ version });

// GET /admin/suppliers (BACKEND-ADMIN §16): in use first, then by name.
export const supplierRowSchema = z.object({
  id: z.string().min(1).max(120),
  name: z.string(),
  phone: z.string(),
  active: z.boolean(),
  /** Received purchases only. */
  purchases: z.int().nonnegative(),
  spent: moneySchema,
  lastPurchaseAt: isoDateTimeSchema.nullable(),
});
export const supplierListSchema = listOf(supplierRowSchema);

export const supplierSchema = supplierRowSchema.extend({
  ...supplierWriteSchema.shape,
  version,
  /** The last ten. */
  recent: z.array(purchaseRowSchema),
});

/** For the choice in a purchase: only those in use. */
export const supplierOptionsSchema = z.object({
  items: z.array(z.object({ id: z.string(), name: z.string() })),
});
