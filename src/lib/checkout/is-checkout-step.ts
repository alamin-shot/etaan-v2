import { CHECKOUT_STEPS } from "@/constants/checkout/checkout";
import type { CheckoutStep } from "@/types/api/checkout";

export const isCheckoutStep = (value: string): value is CheckoutStep =>
  CHECKOUT_STEPS.some((step) => step === value);
