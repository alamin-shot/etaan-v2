import { z } from "zod";

import {
  PURCHASE_LIMITS as MAX,
  PURCHASE_STATUSES,
} from "@/constants/admin/purchasing";
import { emptyIsUnset, listOf } from "@/validations/api/admin/list-query";
import {
  isoDateTimeSchema,
  moneySchema,
} from "@/validations/api/common-schemas";

const id = z.string().regex(/^[a-zA-Z0-9_-]{1,120}$/);
const version = z.int().positive();
const pieces = z.int().min(1).max(MAX.pieces);
/** Poisha per piece. */
const cost = z.int().nonnegative();

export const purchaseQuerySchema = z.object({
  q: emptyIsUnset(z.string().trim().max(60)),
  supplier: emptyIsUnset(id),
  status: emptyIsUnset(z.enum(PURCHASE_STATUSES)),
  page: emptyIsUnset(z.coerce.number().int().min(1).max(10_000)).default(1),
});

// GET /admin/purchases (BACKEND-ADMIN §16), newest first.
export const purchaseRowSchema = z.object({
  id,
  number: z.string(),
  status: z.enum(PURCHASE_STATUSES),
  supplier: z.object({ id, name: z.string() }),
  date: z.iso.date(),
  pieces: z.int().nonnegative(),
  /** Items plus the other costs. */
  total: moneySchema,
});
export const purchaseListSchema = listOf(purchaseRowSchema);

export const skuNameSchema = z.object({
  skuId: id,
  name: z.string(),
  /** "White · M" */
  options: z.string(),
  image: z.string().nullable(),
});

export const purchaseSchema = purchaseRowSchema.extend({
  extraCost: cost,
  note: z.string(),
  lines: z.array(skuNameSchema.extend({ qty: pieces, cost })),
  received: z.object({ at: isoDateTimeSchema, by: z.string() }).nullable(),
  version,
});

export const purchaseWriteSchema = z.object({
  supplierId: id,
  date: z.iso.date(),
  extraCost: cost,
  note: z.string().trim().max(MAX.note),
  lines: z
    .array(z.object({ skuId: id, qty: pieces, cost }))
    .min(1)
    .max(MAX.lines),
});
export const purchaseUpdateSchema = purchaseWriteSchema.extend({ version });

/** "Receive goods" and "Cancel purchase". */
export const purchaseStepSchema = z.object({ version });
