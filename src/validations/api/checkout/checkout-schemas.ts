import { z } from "zod";

import {
  CHECKOUT_STATUSES,
  CHECKOUT_STEPS,
  PAYMENT_METHODS,
} from "@/constants/checkout/checkout";
import { otpCodeSchema } from "@/validations/api/auth/fields";
import { appliedDiscountSchema } from "@/validations/api/cart/discount-schemas";
import { addressSchema } from "@/validations/api/checkout/address-schema";
import {
  isoDateTimeSchema,
  moneySchema,
} from "@/validations/api/common-schemas";
import {
  orderDeliverySchema,
  orderIdSchema,
  orderLineSchema,
} from "@/validations/api/orders/order-schemas";

// Checkout contract (API-CONTRACTS "Checkout", L7–L8). Every amount comes from the server.
export const checkoutIdSchema = z.string().regex(/^[a-zA-Z0-9_-]{1,120}$/);

export const checkoutSessionSchema = z.object({
  id: checkoutIdSchema,
  status: z.enum(CHECKOUT_STATUSES),
  /** Set once the order exists; one checkout never makes two orders. */
  orderId: orderIdSchema.nullable(),
  /** The first screen that is not finished yet. */
  step: z.enum(CHECKOUT_STEPS),
  /** Until when the items are held; in the past = no longer held (D-282 Q3). */
  heldUntil: isoDateTimeSchema,
  lines: z.array(orderLineSchema).min(1),
  address: addressSchema.nullable(),
  /** The signed-in customer, to fill in the empty address form. */
  customer: z
    .object({
      name: z.string(),
      phone: z.string().nullable(),
      email: z.string().nullable(),
    })
    .nullable(),
  delivery: orderDeliverySchema.nullable(),
  pricing: z.object({
    subtotal: moneySchema,
    discount: appliedDiscountSchema,
    delivery: moneySchema.nullable(),
    total: moneySchema,
  }),
  /** Only methods that are switched on (D-282 Q6); `available` false = not for this order. */
  paymentMethods: z.array(
    z.object({ id: z.enum(PAYMENT_METHODS), available: z.boolean() }),
  ),
  paymentMethod: z.enum(PAYMENT_METHODS).nullable(),
  codMaxAmount: moneySchema,
});

export const paymentMethodSchema = z.object({
  method: z.enum(PAYMENT_METHODS),
});

export const phoneCodeSchema = z.object({ code: otpCodeSchema });

// POST /checkout/{id}/place-order → the order, new or already placed.
export const placedOrderSchema = z.object({ orderId: orderIdSchema });

// What the browser gets back from our own server: never the address (D-075).
export const checkoutProgressSchema = checkoutSessionSchema.pick({
  id: true,
  step: true,
  orderId: true,
});
