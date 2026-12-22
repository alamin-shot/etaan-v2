import "server-only";

import type { NextRequest } from "next/server";

import { RATE_LIMITS } from "@/constants/security/rate-limits";
import { checkLimits } from "@/lib/api-handlers/auth/check-limits";
import { byIpAnd } from "@/lib/api-handlers/auth/limit-keys";
import { otpGlobalLimits } from "@/lib/api-handlers/auth/otp-global-limits";
import { otpUnavailable } from "@/lib/api-handlers/auth/otp-unavailable";
import { CHECKOUT_WRITE_LIMITS } from "@/lib/api-handlers/checkout/checkout-step";
import { openGate } from "@/lib/api-handlers/checkout/open-gate";
import {
  jsonData,
  jsonError,
  jsonErrorOf,
} from "@/lib/api-proxy/json-response";
import { tooManyRequests } from "@/lib/api-proxy/too-many-requests";
import { callDataSource } from "@/lib/data-source/call-data-source";
import { otpSendResponseSchema } from "@/validations/api/auth/otp-schemas";
import { checkoutSessionSchema } from "@/validations/api/checkout/checkout-schemas";

// POST /api/checkout/{id}/phone-code (L8): an SMS code to the saved address's phone. The number is
// read from the backend, never from the browser, and gets the same limits and site-wide SMS caps
// as sign-in codes (D-090, D-241).
export async function phoneCodeSend(request: NextRequest, id: string) {
  const gate = await openGate(request, {
    id,
    botLevel: "deepAnalysis",
    limits: CHECKOUT_WRITE_LIMITS,
  });
  if (!gate.ok) return gate.response;
  const { requestId, headers } = gate;
  const checkout = await callDataSource(
    { method: "GET", path: `/checkout/${id}`, headers },
    checkoutSessionSchema,
  );
  if (!checkout.ok) return jsonError(checkout.error, requestId);
  const phone = checkout.data.address?.phone;
  if (!phone) {
    const message = "The address is missing.";
    return jsonErrorOf(409, "CHECKOUT_INCOMPLETE", message, requestId);
  }
  const limited = await checkLimits(request, phone, [
    { rule: RATE_LIMITS.otpSend, key: byIpAnd },
  ]);
  if (limited) return tooManyRequests(limited.retryAfterSeconds, requestId);
  const capped = await checkLimits(request, phone, otpGlobalLimits("sms"));
  if (capped) return otpUnavailable(capped.retryAfterSeconds, requestId);
  const result = await callDataSource(
    { method: "POST", path: `/checkout/${id}/phone-code`, headers },
    otpSendResponseSchema,
  );
  return result.ok
    ? jsonData(result.data, undefined, requestId)
    : jsonError(result.error, requestId);
}
