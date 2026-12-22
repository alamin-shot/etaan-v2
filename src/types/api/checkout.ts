import type { z } from "zod";

import type {
  CHECKOUT_STEPS,
  PAYMENT_METHODS,
} from "@/constants/checkout/checkout";
import type { addressSchema } from "@/validations/api/checkout/address-schema";
import type {
  checkoutProgressSchema,
  checkoutSessionSchema,
} from "@/validations/api/checkout/checkout-schemas";

export type CheckoutStep = (typeof CHECKOUT_STEPS)[number];
export type PaymentMethod = (typeof PAYMENT_METHODS)[number];
export type Address = z.infer<typeof addressSchema>;
export type CheckoutSession = z.infer<typeof checkoutSessionSchema>;
export type CheckoutProgress = z.infer<typeof checkoutProgressSchema>;
