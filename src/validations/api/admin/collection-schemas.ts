import { z } from "zod";

import { COLLECTION_LIMITS as MAX } from "@/constants/admin/product-tools";
import { emptyIsUnset, listOf } from "@/validations/api/admin/list-query";
import {
  imageSchema,
  isoDateTimeSchema,
  moneySchema,
} from "@/validations/api/common-schemas";

const id = z.string().min(1).max(120);
const version = z.int().positive();

export const collectionQuerySchema = z.object({
  q: emptyIsUnset(z.string().trim().max(60)),
  page: emptyIsUnset(z.coerce.number().int().min(1).max(10_000)).default(1),
});

export const collectionWriteSchema = z.object({
  name: z.string().trim().min(1).max(MAX.name),
  active: z.boolean(),
  /** In the shop's order. */
  productIds: z
    .array(id)
    .min(1)
    .max(MAX.items)
    .refine((list) => new Set(list).size === list.length),
});
export const collectionUpdateSchema = collectionWriteSchema.extend({ version });

const collectionHeadSchema = z.object({
  id,
  name: z.string(),
  active: z.boolean(),
  /** A product row of the home page shows it. */
  onHome: z.boolean(),
  updatedAt: isoDateTimeSchema,
});

// GET /admin/collections (BACKEND-ADMIN §17): last changed first.
export const collectionListSchema = listOf(
  collectionHeadSchema.extend({ products: z.int().nonnegative() }),
);

export const collectionSchema = collectionHeadSchema.extend({
  version,
  products: z.array(
    z.object({
      id,
      name: z.string(),
      price: moneySchema,
      image: imageSchema.nullable(),
    }),
  ),
});

/** For the home page's product rows: active ones, by name. */
export const collectionOptionsSchema = z.object({
  items: z.array(z.object({ id, name: z.string() })),
});
