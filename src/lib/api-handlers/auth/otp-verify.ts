import "server-only";

import type { NextRequest } from "next/server";
import { z } from "zod";

import { RATE_LIMITS } from "@/constants/security/rate-limits";
import { guardStateChange } from "@/lib/api-proxy/guard-state-change";
import {
  jsonData,
  jsonError,
  jsonNoContent,
} from "@/lib/api-proxy/json-response";
import { readJsonBody } from "@/lib/api-proxy/read-json-body";
import { requestIdOf } from "@/lib/api-proxy/request-id";
import { tooManyRequests } from "@/lib/api-proxy/too-many-requests";
import { validationFailed } from "@/lib/api-proxy/validation-failed";
import { checkLimits } from "@/lib/api-handlers/auth/check-limits";
import { byIdentity } from "@/lib/api-handlers/auth/limit-keys";
import { authForwardHeaders } from "@/lib/auth/auth-forward-headers";
import { setAuthCookies } from "@/lib/auth/set-auth-cookies";
import { callDataSource } from "@/lib/data-source/call-data-source";
import { browserOtpVerifySchema } from "@/validations/api/auth/otp-schemas";
import { backendLoginResponseSchema } from "@/validations/api/auth/token-schemas";
import type { OtpVerifyRequest } from "@/types/api/auth";

// POST /api/auth/otp/verify: per-phone limit (D-090). login → cookies + { user } (unknown phone =
// new account, D-091); register → 204, the account exists now but nobody is signed in (D-237).
export async function otpVerify(request: NextRequest) {
  const requestId = requestIdOf(request.headers);
  const rejected = await guardStateChange(request, requestId);
  if (rejected) return rejected;
  const parsed = browserOtpVerifySchema.safeParse(await readJsonBody(request));
  if (!parsed.success) return validationFailed(parsed.error, requestId);
  const limited = await checkLimits<OtpVerifyRequest>(request, parsed.data, [
    { rule: RATE_LIMITS.otpVerify, key: (_, body) => byIdentity(body.phone) },
  ]);
  if (limited) return tooManyRequests(limited.retryAfterSeconds, requestId);
  const call = {
    method: "POST" as const,
    path: "/auth/otp/verify" as const,
    body: parsed.data,
    headers: authForwardHeaders(request, requestId),
  };
  if (parsed.data.purpose === "register") {
    const result = await callDataSource(call, z.undefined());
    return result.ok
      ? jsonNoContent(requestId)
      : jsonError(result.error, requestId);
  }
  const result = await callDataSource(call, backendLoginResponseSchema);
  if (!result.ok) return jsonError(result.error, requestId);
  const response = jsonData({ user: result.data.user }, undefined, requestId);
  return setAuthCookies(response, result.data.tokens);
}
