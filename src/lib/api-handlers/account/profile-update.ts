import "server-only";

import type { NextRequest } from "next/server";

import { RATE_LIMITS } from "@/constants/security/rate-limits";
import { accessTokenOf } from "@/lib/api-handlers/account/access-token-of";
import { accountHeaders } from "@/lib/api-handlers/account/account-headers";
import { guardStateChange } from "@/lib/api-proxy/guard-state-change";
import { jsonData, jsonError } from "@/lib/api-proxy/json-response";
import { readJsonBody } from "@/lib/api-proxy/read-json-body";
import { requestIdOf } from "@/lib/api-proxy/request-id";
import { tooManyRequests } from "@/lib/api-proxy/too-many-requests";
import { validationFailed } from "@/lib/api-proxy/validation-failed";
import { callDataSource } from "@/lib/data-source/call-data-source";
import { clientIp } from "@/lib/rate-limit/client-ip";
import { rateLimit } from "@/lib/rate-limit/rate-limiter";
import { profileUpdateSchema } from "@/validations/api/account/profile-schemas";
import { userResponseSchema } from "@/validations/api/auth/user-schema";

// PATCH /api/account/profile { firstName, lastName } → { user } (D-247): origin check, signed in,
// the same name rules as the form, then the backend.
export async function profileUpdate(request: NextRequest) {
  const requestId = requestIdOf(request.headers);
  const rejected = await guardStateChange(request, requestId);
  if (rejected) return rejected;
  const access = accessTokenOf(request, requestId);
  if (!access.ok) return access.response;
  const limit = await rateLimit(
    RATE_LIMITS.accountWrite,
    clientIp(request.headers),
  );
  if (!limit.allowed) {
    return tooManyRequests(limit.retryAfterSeconds, requestId);
  }
  const parsed = profileUpdateSchema.safeParse(await readJsonBody(request));
  if (!parsed.success) return validationFailed(parsed.error, requestId);
  const result = await callDataSource(
    {
      method: "PATCH",
      path: "/account/profile",
      body: parsed.data,
      headers: accountHeaders(request, requestId, access.token),
    },
    userResponseSchema,
  );
  return result.ok
    ? jsonData(result.data, undefined, requestId)
    : jsonError(result.error, requestId);
}
