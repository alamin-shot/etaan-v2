import { z } from "zod";
import {
  ORDER_DESK_LIMITS as MAX,
  STAFF_SOURCES,
} from "@/constants/admin/order-desk";
import { appliedDiscountSchema } from "@/validations/api/cart/discount-schemas";
import {
  addressSchema,
  lineSchema,
} from "@/validations/api/checkout/address-schema";
import { moneySchema } from "@/validations/api/common-schemas";
import { orderIdSchema } from "@/validations/api/orders/order-schemas";

export const version = z.int().positive();

const skuId = z.string().regex(/^[a-zA-Z0-9_-]{1,120}$/);

export const note = z.string().trim().max(MAX.note);

const lines = z
  .array(z.object({ skuId, qty: z.int().min(1).max(MAX.perLine) }))
  .min(1)
  .max(MAX.lines);

// Percent, or whole Taka in poisha; the backend knows the limit of the role (D-319 Q2).
const discountValue = z.discriminatedUnion("kind", [
  z.object({ kind: z.literal("percent"), value: z.int().min(1).max(100) }),
  z.object({
    kind: z.literal("amount"),
    value: z.int().positive().multipleOf(100),
  }),
]);

export const staffDiscountSchema = discountValue
  .and(
    z.object({
      reason: lineSchema(MAX.reason).refine((text) => text.length > 0),
    }),
  )
  .nullable();

// POST /admin/orders/quote: what these items cost now. `orderId`: an order that is being changed, so
// its own pieces count as free.
export const orderQuoteRequestSchema = z.object({
  orderId: orderIdSchema.optional(),
  lines,
  districtCode: z.string().max(40).nullable(),
  discount: discountValue.nullable(),
});

export const orderQuoteSchema = z.object({
  lines: z.array(
    z.object({
      skuId,
      unitPrice: moneySchema,
      lineTotal: moneySchema,
      available: z.int().nonnegative(),
    }),
  ),
  pricing: z.object({
    subtotal: moneySchema,
    discount: appliedDiscountSchema,
    /** null until the district is known. */
    delivery: moneySchema.nullable(),
    total: moneySchema,
  }),
});

// `total` is the one staff told the customer: another one now is refused (TOTAL_CHANGED).
const total = z.int().nonnegative();

export const orderCreateSchema = z.object({
  /** The unfinished checkout it came from (BACKEND-ADMIN §15); the backend marks it as ordered. */
  checkoutId: orderIdSchema.optional(),
  source: z.enum(STAFF_SOURCES),
  lines,
  address: addressSchema,
  discount: staffDiscountSchema,
  note,
  confirmed: z.boolean(),
  total,
});

export const orderLinesUpdateSchema = z.object({
  lines,
  discount: staffDiscountSchema,
  total,
  version,
});
