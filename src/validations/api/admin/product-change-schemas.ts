import { z } from "zod";

import { CHANGE_LIMITS as MAX } from "@/constants/admin/product-changes";
import { MAX_BULK_IDS, STOCK_LIMITS } from "@/constants/admin/products";
import { choiceIdSchema } from "@/validations/api/admin/choice-list-schemas";
import {
  isoDateTimeSchema,
  moneySchema,
} from "@/validations/api/common-schemas";

const id = z.string().min(1).max(120);
const notZero = (value: number) => value !== 0;

// What changes; the backend rounds every price down to whole Taka (D-204).
export const productChangeSchema = z.discriminatedUnion("kind", [
  z.object({
    kind: z.literal("price"),
    /** Below 0: down. `amount` in poisha. */
    step: z.discriminatedUnion("by", [
      z.object({
        by: z.literal("percent"),
        value: z.int().min(-MAX.down).max(MAX.up).refine(notZero),
      }),
      z.object({
        by: z.literal("amount"),
        value: z
          .int()
          .multipleOf(100)
          .min(-MAX.amount)
          .max(MAX.amount)
          .refine(notZero),
      }),
    ]),
  }),
  z.object({
    kind: z.literal("sale"),
    percent: z.int().min(1).max(MAX.down),
  }),
  z.object({ kind: z.literal("endSale") }),
  z.object({ kind: z.literal("season"), season: choiceIdSchema }),
  z.object({
    kind: z.literal("lowStock"),
    value: z.int().min(0).max(STOCK_LIMITS.thresholdMax),
  }),
  z.object({ kind: z.literal("collection"), collectionId: id }),
]);

export const changePreviewRequestSchema = z.object({
  ids: z.array(id).min(1).max(MAX_BULK_IDS),
  change: productChangeSchema,
});
export const changeRequestSchema = changePreviewRequestSchema.extend({
  reason: z.string().trim().min(1).max(MAX.reason),
  /** From the preview: what staff saw is what is saved. */
  check: z.string().min(1).max(200),
});

const prices = z.object({
  price: moneySchema,
  compareAtPrice: moneySchema.nullable(),
});
const skipped = z.array(z.object({ id, name: z.string(), code: z.string() }));

export const changePreviewSchema = z.object({
  check: z.string().min(1).max(200),
  /** `was` and `now`: only for price changes. */
  items: z.array(
    z.object({
      id,
      name: z.string(),
      was: prices.nullable(),
      now: prices.nullable(),
    }),
  ),
  skipped,
});

export const changeResultSchema = z.object({
  id,
  updated: z.array(z.object({ id, slug: z.string() })),
  skipped,
});

// GET /admin/products/changes: the last 50, newest first.
export const changeListSchema = z.object({
  items: z.array(
    z.object({
      id,
      at: isoDateTimeSchema,
      by: z.string(),
      reason: z.string(),
      change: productChangeSchema,
      /** The season's or collection's name. */
      target: z.string().nullable(),
      products: z.int().nonnegative(),
      /** For 24 hours, until it was used. */
      canGoBack: z.boolean(),
    }),
  ),
});
