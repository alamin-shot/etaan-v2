import "server-only";

import type { NextRequest } from "next/server";

import { RATE_LIMITS } from "@/constants/security/rate-limits";
import { guardStateChange } from "@/lib/api-proxy/guard-state-change";
import {
  jsonData,
  jsonError,
  jsonErrorOf,
} from "@/lib/api-proxy/json-response";
import { readJsonBody } from "@/lib/api-proxy/read-json-body";
import { requestIdOf } from "@/lib/api-proxy/request-id";
import { tooManyRequests } from "@/lib/api-proxy/too-many-requests";
import { validationFailed } from "@/lib/api-proxy/validation-failed";
import { checkLimits } from "@/lib/api-handlers/auth/check-limits";
import { byIpAnd } from "@/lib/api-handlers/auth/limit-keys";
import { otpGlobalLimits } from "@/lib/api-handlers/auth/otp-global-limits";
import { otpUnavailable } from "@/lib/api-handlers/auth/otp-unavailable";
import { authForwardHeaders } from "@/lib/auth/auth-forward-headers";
import { customerSignInOpen } from "@/lib/auth/customer-sign-in-open";
import { otpAddressOf } from "@/lib/auth/otp-address-of";
import { callDataSource } from "@/lib/data-source/call-data-source";
import {
  browserOtpSendSchema,
  otpSendResponseSchema,
} from "@/validations/api/auth/otp-schemas";
import type { OtpSendRequest } from "@/types/api/auth";

// POST /auth/otp/send: origin → BotID Deep (D-117) → Zod (BD numbers only, D-091) → phone or
// email + IP limit (D-090) → the channel's site-wide caps (D-241): when one is used up, 503
// OTP_UNAVAILABLE ("We can't send a code right now") → backend → { resendAfter }.
export async function otpSend(request: NextRequest) {
  const requestId = requestIdOf(request.headers);
  if (!customerSignInOpen()) {
    return jsonErrorOf(404, "NOT_FOUND", "Not available.", requestId);
  }
  const rejected = await guardStateChange(request, requestId, "deepAnalysis");
  if (rejected) return rejected;
  const parsed = browserOtpSendSchema.safeParse(await readJsonBody(request));
  if (!parsed.success) return validationFailed(parsed.error, requestId);
  const limited = await checkLimits<OtpSendRequest>(request, parsed.data, [
    {
      rule: RATE_LIMITS.otpSend,
      key: (req, body) => byIpAnd(req, otpAddressOf(body)),
    },
  ]);
  if (limited) return tooManyRequests(limited.retryAfterSeconds, requestId);
  const capped = await checkLimits<OtpSendRequest>(
    request,
    parsed.data,
    otpGlobalLimits(parsed.data.channel),
  );
  if (capped) return otpUnavailable(capped.retryAfterSeconds, requestId);
  const result = await callDataSource(
    {
      method: "POST",
      path: "/auth/otp/send",
      body: parsed.data,
      headers: authForwardHeaders(request, requestId),
    },
    otpSendResponseSchema,
  );
  return result.ok
    ? jsonData(result.data, undefined, requestId)
    : jsonError(result.error, requestId);
}
