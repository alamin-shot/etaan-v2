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
import { byIdentity } from "@/lib/api-handlers/auth/limit-keys";
import { authForwardHeaders } from "@/lib/auth/auth-forward-headers";
import { customerSignInOpen } from "@/lib/auth/customer-sign-in-open";
import { otpAddressOf } from "@/lib/auth/otp-address-of";
import { setAuthCookies } from "@/lib/auth/set-auth-cookies";
import { callDataSource } from "@/lib/data-source/call-data-source";
import { otpVerifyRequestSchema } from "@/validations/api/auth/otp-schemas";
import { backendLoginResponseSchema } from "@/validations/api/auth/token-schemas";
import type { OtpVerifyRequest } from "@/types/api/auth";

// POST /auth/otp/verify: per phone/email limit (D-090) → backend → cookies + { user, isNew }.
// An unknown phone or email becomes a new account; the answer looks the same (D-240).
export async function otpVerify(request: NextRequest) {
  const requestId = requestIdOf(request.headers);
  if (!customerSignInOpen()) {
    return jsonErrorOf(404, "NOT_FOUND", "Not available.", requestId);
  }
  const rejected = await guardStateChange(request, requestId);
  if (rejected) return rejected;
  const parsed = otpVerifyRequestSchema.safeParse(await readJsonBody(request));
  if (!parsed.success) return validationFailed(parsed.error, requestId);
  const limited = await checkLimits<OtpVerifyRequest>(request, parsed.data, [
    {
      rule: RATE_LIMITS.otpVerify,
      key: (_, body) => byIdentity(otpAddressOf(body)),
    },
  ]);
  if (limited) return tooManyRequests(limited.retryAfterSeconds, requestId);
  const result = await callDataSource(
    {
      method: "POST",
      path: "/auth/otp/verify",
      body: parsed.data,
      headers: authForwardHeaders(request, requestId),
    },
    backendLoginResponseSchema,
  );
  if (!result.ok) return jsonError(result.error, requestId);
  const { user, isNew, tokens } = result.data;
  return setAuthCookies(
    jsonData({ user, isNew }, undefined, requestId),
    tokens,
  );
}
