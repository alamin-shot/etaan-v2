import "server-only";

import { checkoutStatus } from "@/lib/api-handlers/checkout/checkout-status";
import { checkoutStep } from "@/lib/api-handlers/checkout/checkout-step";
import { phoneCodeSend } from "@/lib/api-handlers/checkout/phone-code-send";
import { placeOrder } from "@/lib/api-handlers/checkout/place-order";
import { startCheckout } from "@/lib/api-handlers/checkout/start-checkout";
import { addressSchema } from "@/validations/api/checkout/address-schema";
import {
  paymentMethodSchema,
  phoneCodeSchema,
} from "@/validations/api/checkout/checkout-schemas";
import type { ServerRoute } from "@/types/server-functions/server-call";

// The checkout (L7–L8): start or continue it, the steps, the phone code (5 wrong tries end a code,
// D-090) and placing the order with an Idempotency-Key.
export const CHECKOUT_ROUTES: readonly ServerRoute[] = [
  { method: "POST", pattern: "/checkout/sessions", handler: startCheckout },
  {
    method: "GET",
    pattern: "/checkout/:id",
    handler: (request, { id = "" }) => checkoutStatus(request, id),
  },
  {
    method: "PUT",
    pattern: "/checkout/:id/address",
    handler: (request, { id = "" }) =>
      checkoutStep(request, {
        id,
        method: "PUT",
        action: "address",
        body: addressSchema,
      }),
  },
  {
    method: "PUT",
    pattern: "/checkout/:id/payment-method",
    handler: (request, { id = "" }) =>
      checkoutStep(request, {
        id,
        method: "PUT",
        action: "payment-method",
        body: paymentMethodSchema,
      }),
  },
  {
    method: "POST",
    pattern: "/checkout/:id/phone-code",
    handler: (request, { id = "" }) => phoneCodeSend(request, id),
  },
  {
    method: "POST",
    pattern: "/checkout/:id/place-order",
    handler: (request, { id = "" }) => placeOrder(request, id),
  },
  {
    method: "POST",
    pattern: "/checkout/:id/phone-code/verify",
    handler: (request, { id = "" }) =>
      checkoutStep(request, {
        id,
        method: "POST",
        action: "phone-code/verify",
        body: phoneCodeSchema,
      }),
  },
];
