import "server-only";

import type { NextRequest } from "next/server";

import { RATE_LIMITS } from "@/constants/security/rate-limits";
import { accessTokenOf } from "@/lib/api-handlers/account/access-token-of";
import { accountHeaders } from "@/lib/api-handlers/account/account-headers";
import { checkLimits } from "@/lib/api-handlers/auth/check-limits";
import { byIpAnd } from "@/lib/api-handlers/auth/limit-keys";
import { otpGlobalLimits } from "@/lib/api-handlers/auth/otp-global-limits";
import { otpUnavailable } from "@/lib/api-handlers/auth/otp-unavailable";
import { guardStateChange } from "@/lib/api-proxy/guard-state-change";
import { jsonData, jsonError } from "@/lib/api-proxy/json-response";
import { readJsonBody } from "@/lib/api-proxy/read-json-body";
import { requestIdOf } from "@/lib/api-proxy/request-id";
import { tooManyRequests } from "@/lib/api-proxy/too-many-requests";
import { validationFailed } from "@/lib/api-proxy/validation-failed";
import { otpAddressOf } from "@/lib/auth/otp-address-of";
import { callDataSource } from "@/lib/data-source/call-data-source";
import { contactSendSchema } from "@/validations/api/account/contact-schemas";
import { otpSendResponseSchema } from "@/validations/api/auth/otp-schemas";
import type { ContactSendRequest } from "@/types/api/account";

// POST /api/account/contact/send: add a phone or email (D-246): origin, signed in, Zod, the same
// limits as sign-in and the site-wide SMS/email caps; no BotID (the customer is signed in).
export async function contactSend(request: NextRequest) {
  const requestId = requestIdOf(request.headers);
  const rejected = await guardStateChange(request, requestId);
  if (rejected) return rejected;
  const access = accessTokenOf(request, requestId);
  if (!access.ok) return access.response;
  const parsed = contactSendSchema.safeParse(await readJsonBody(request));
  if (!parsed.success) return validationFailed(parsed.error, requestId);
  const limited = await checkLimits<ContactSendRequest>(request, parsed.data, [
    {
      rule: RATE_LIMITS.otpSend,
      key: (req, body) => byIpAnd(req, otpAddressOf(body)),
    },
  ]);
  if (limited) return tooManyRequests(limited.retryAfterSeconds, requestId);
  const capped = await checkLimits<ContactSendRequest>(
    request,
    parsed.data,
    otpGlobalLimits(parsed.data.channel),
  );
  if (capped) return otpUnavailable(capped.retryAfterSeconds, requestId);
  const result = await callDataSource(
    {
      method: "POST",
      path: "/account/contact/send",
      body: parsed.data,
      headers: accountHeaders(request, requestId, access.token),
    },
    otpSendResponseSchema,
  );
  return result.ok
    ? jsonData(result.data, undefined, requestId)
    : jsonError(result.error, requestId);
}
