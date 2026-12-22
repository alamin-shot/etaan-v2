import "server-only";

import type { NextRequest } from "next/server";

import { RATE_LIMITS } from "@/constants/security/rate-limits";
import { openGate } from "@/lib/api-handlers/checkout/open-gate";
import { jsonData, jsonError } from "@/lib/api-proxy/json-response";
import { readJsonBody } from "@/lib/api-proxy/read-json-body";
import { validationFailed } from "@/lib/api-proxy/validation-failed";
import { callDataSource } from "@/lib/data-source/call-data-source";
import {
  checkoutProgressSchema,
  checkoutSessionSchema,
} from "@/validations/api/checkout/checkout-schemas";
import type { CheckoutStepWrite } from "@/types/api-handlers/checkout";

export const CHECKOUT_WRITE_LIMITS = {
  ip: RATE_LIMITS.checkoutWriteIp,
  cart: RATE_LIMITS.checkoutWriteCart,
};

// One finished part of the checkout: address, payment method or phone code. The body is checked
// again here (§7.4); the answer holds no address (D-075).
export async function checkoutStep(
  request: NextRequest,
  { id, method, action, body }: CheckoutStepWrite,
) {
  const gate = await openGate(request, { id, limits: CHECKOUT_WRITE_LIMITS });
  if (!gate.ok) return gate.response;
  const { requestId, headers } = gate;
  const parsed = body.safeParse(await readJsonBody(request));
  if (!parsed.success) return validationFailed(parsed.error, requestId);
  const result = await callDataSource(
    { method, path: `/checkout/${id}/${action}`, body: parsed.data, headers },
    checkoutSessionSchema,
  );
  if (!result.ok) return jsonError(result.error, requestId);
  const progress = checkoutProgressSchema.parse(result.data);
  return jsonData(progress, undefined, requestId);
}
