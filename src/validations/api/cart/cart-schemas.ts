import { z } from "zod";

import {
  CART_LIMITS,
  CART_LINE_STATUSES,
  STOCK_STATUSES,
} from "@/constants/cart/cart";
import { appliedDiscountSchema } from "@/validations/api/cart/discount-schemas";
import { imageSchema, moneySchema } from "@/validations/api/common-schemas";

// Cart contract (API-CONTRACTS "Cart", L5). Prices always come from the server (§18.2).
const idSchema = z
  .string()
  .min(1)
  .max(120)
  .regex(/^[a-zA-Z0-9_-]+$/);

export const cartAddSchema = z.object({
  skuId: idSchema,
  qty: z.int().min(1).max(CART_LIMITS.perLine),
});

export const cartQtySchema = z.object({
  qty: z.int().min(1).max(CART_LIMITS.perLine),
});

export const cartLineIdSchema = idSchema;

export const cartLineSchema = z.object({
  lineId: idSchema,
  skuId: idSchema,
  product: z.object({
    id: z.string(),
    slug: z.string(),
    name: z.string(),
    image: imageSchema,
  }),
  colour: z.object({ code: z.string(), name: z.string() }),
  size: z.object({ code: z.string(), label: z.string() }),
  qty: z.int().positive(),
  maxQty: z.int().nonnegative(),
  unitPrice: moneySchema,
  /** Set when the price differs from the one shown when the item was added (L6). */
  priceChanged: z.object({ from: moneySchema }).nullable(),
  /** 0 for a line that cannot be bought now, so the lines always add up to the subtotal. */
  lineTotal: moneySchema,
  status: z.enum(CART_LINE_STATUSES),
  stockStatus: z.enum(STOCK_STATUSES),
});

// The customer wanted `requested`, but only `applied` can be bought now (stock or limit, D-076).
export const cartWarningSchema = z.object({
  code: z.literal("QTY_REDUCED"),
  lineId: idSchema,
  requested: z.int().positive(),
  applied: z.int().positive(),
});

export const cartSchema = z.object({
  id: z.string(),
  lines: z.array(cartLineSchema),
  pricing: z.object({
    subtotal: moneySchema,
    discount: appliedDiscountSchema,
    total: moneySchema,
  }),
  warnings: z.array(cartWarningSchema),
});

export const cartCountSchema = z.object({ count: z.int().nonnegative() });
