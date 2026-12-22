import {
  getCheckout,
  setCheckoutAddress,
  setPaymentMethod,
} from "@/mocks/handlers/checkout/checkout-steps";
import {
  sendPhoneCode,
  verifyPhoneCode,
} from "@/mocks/handlers/checkout/phone-code";
import { placeOrder } from "@/mocks/handlers/checkout/place-order";
import { startCheckout } from "@/mocks/handlers/checkout/start-checkout";
import type { MockRoute } from "@/types/mocks/handler";

// Checkout (L7–L8, D-282).
export const CHECKOUT_ROUTES: MockRoute[] = [
  { method: "POST", pattern: "/checkout/sessions", handler: startCheckout },
  { method: "GET", pattern: "/checkout/:id", handler: getCheckout },
  {
    method: "PUT",
    pattern: "/checkout/:id/address",
    handler: setCheckoutAddress,
  },
  {
    method: "PUT",
    pattern: "/checkout/:id/payment-method",
    handler: setPaymentMethod,
  },
  {
    method: "POST",
    pattern: "/checkout/:id/phone-code",
    handler: sendPhoneCode,
  },
  {
    method: "POST",
    pattern: "/checkout/:id/phone-code/verify",
    handler: verifyPhoneCode,
  },
  {
    method: "POST",
    pattern: "/checkout/:id/place-order",
    handler: placeOrder,
  },
];
