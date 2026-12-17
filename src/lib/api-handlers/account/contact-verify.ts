import "server-only";

import type { NextRequest } from "next/server";

import { RATE_LIMITS } from "@/constants/security/rate-limits";
import { accessTokenOf } from "@/lib/api-handlers/account/access-token-of";
import { accountHeaders } from "@/lib/api-handlers/account/account-headers";
import { checkLimits } from "@/lib/api-handlers/auth/check-limits";
import { byIdentity } from "@/lib/api-handlers/auth/limit-keys";
import { guardStateChange } from "@/lib/api-proxy/guard-state-change";
import { jsonData, jsonError } from "@/lib/api-proxy/json-response";
import { readJsonBody } from "@/lib/api-proxy/read-json-body";
import { requestIdOf } from "@/lib/api-proxy/request-id";
import { tooManyRequests } from "@/lib/api-proxy/too-many-requests";
import { validationFailed } from "@/lib/api-proxy/validation-failed";
import { otpAddressOf } from "@/lib/auth/otp-address-of";
import { callDataSource } from "@/lib/data-source/call-data-source";
import { contactVerifySchema } from "@/validations/api/account/contact-schemas";
import { userResponseSchema } from "@/validations/api/auth/user-schema";
import type { ContactVerifyRequest } from "@/types/api/account";

// POST /api/account/contact/verify: the code for a new phone or email → { user } with it added
// and verified. Per phone/email limit as at sign-in (D-090, D-246).
export async function contactVerify(request: NextRequest) {
  const requestId = requestIdOf(request.headers);
  const rejected = await guardStateChange(request, requestId);
  if (rejected) return rejected;
  const access = accessTokenOf(request, requestId);
  if (!access.ok) return access.response;
  const parsed = contactVerifySchema.safeParse(await readJsonBody(request));
  if (!parsed.success) return validationFailed(parsed.error, requestId);
  const limited = await checkLimits<ContactVerifyRequest>(
    request,
    parsed.data,
    [
      {
        rule: RATE_LIMITS.otpVerify,
        key: (_, body) => byIdentity(otpAddressOf(body)),
      },
    ],
  );
  if (limited) return tooManyRequests(limited.retryAfterSeconds, requestId);
  const result = await callDataSource(
    {
      method: "POST",
      path: "/account/contact/verify",
      body: parsed.data,
      headers: accountHeaders(request, requestId, access.token),
    },
    userResponseSchema,
  );
  return result.ok
    ? jsonData(result.data, undefined, requestId)
    : jsonError(result.error, requestId);
}
