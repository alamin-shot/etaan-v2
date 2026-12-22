import { clientRequest } from "@/lib/http/client-request";
import { otpSendResponseSchema } from "@/validations/api/auth/otp-schemas";
import {
  checkoutProgressSchema,
  placedOrderSchema,
} from "@/validations/api/checkout/checkout-schemas";
import type { Address, PaymentMethod } from "@/types/api/checkout";
import type { ClientRequestConfig } from "@/types/http/client";

// Browser checkout calls (L7–L8). No amounts are ever sent (§18.2). Each write
// carries a key, so it can be sent again after a silent session renewal (§12.12).
const once = () => ({ idempotencyKey: crypto.randomUUID() });
const url = (id: string, action: string): ClientRequestConfig["url"] =>
  `/checkout/${encodeURIComponent(id)}${action}`;

export const startCheckout = () =>
  clientRequest(
    { method: "POST", url: "/checkout/sessions", ...once() },
    checkoutProgressSchema,
  );

export const getCheckoutStatus = (id: string) =>
  clientRequest({ method: "GET", url: url(id, "") }, checkoutProgressSchema);

export const saveAddress = (id: string, data: Address) =>
  clientRequest(
    { method: "PUT", url: url(id, "/address"), data, ...once() },
    checkoutProgressSchema,
  );

export const savePaymentMethod = (id: string, method: PaymentMethod) =>
  clientRequest(
    {
      method: "PUT",
      url: url(id, "/payment-method"),
      data: { method },
      ...once(),
    },
    checkoutProgressSchema,
  );

export const sendPhoneCode = (id: string) =>
  clientRequest(
    {
      method: "POST",
      url: url(id, "/phone-code"),
      ...once(),
    },
    otpSendResponseSchema,
  );

export const verifyPhoneCode = (id: string, code: string) =>
  clientRequest(
    {
      method: "POST",
      url: url(id, "/phone-code/verify"),
      data: { code },
      ...once(),
    },
    checkoutProgressSchema,
  );

// Safe to repeat: the same key, and the same checkout, always answer with the same order (§18.8).
export const placeOrder = (id: string, idempotencyKey: string) =>
  clientRequest(
    {
      method: "POST",
      url: url(id, "/place-order"),
      idempotent: true,
      idempotencyKey,
    },
    placedOrderSchema,
  );
