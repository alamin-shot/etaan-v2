import { z } from "zod";

import { MAX_SETTLE_IDS, ORDER_TEXT_LIMITS } from "@/constants/admin/orders";
import { addressSchema } from "@/validations/api/checkout/address-schema";
import {
  orderCourierSchema,
  orderIdSchema,
} from "@/validations/api/orders/order-schemas";

const version = z.int().positive();
const text = (max: number) =>
  z
    .string()
    .trim()
    .min(1)
    .max(max)
    .regex(/^[^\p{Cc}]*$/u);

// POST /admin/orders/{id}/status (plan 22 §4.8): shipping needs the courier, cancelling a reason.
export const orderMoveSchema = z.discriminatedUnion("to", [
  z.object({
    to: z.enum([
      "confirmed",
      "packed",
      "delivered",
      "delivery_failed",
      "returned",
    ]),
    version,
  }),
  z.object({
    to: z.literal("shipped"),
    version,
    courier: orderCourierSchema,
  }),
  z.object({
    to: z.literal("cancelled"),
    version,
    reason: text(ORDER_TEXT_LIMITS.reason),
  }),
]);

// PATCH /admin/orders/{id}/contact: until the parcel ships.
export const orderContactSchema = z.object({ version, address: addressSchema });

// POST /admin/orders/{id}/notes: line breaks are fine, other control characters are not.
export const orderNoteRequestSchema = z.object({
  text: z
    .string()
    .trim()
    .min(1)
    .max(ORDER_TEXT_LIMITS.note)
    .regex(/^(?:[^\p{Cc}]|\n)*$/u),
});

// POST /admin/orders/settle: the courier has paid for these.
export const orderSettleSchema = z.object({
  ids: z.array(orderIdSchema).min(1).max(MAX_SETTLE_IDS),
});

export const orderSettleResultSchema = z.object({
  updated: z.array(orderIdSchema),
});
