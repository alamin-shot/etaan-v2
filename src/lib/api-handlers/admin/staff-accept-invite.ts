import "server-only";

import type { NextRequest } from "next/server";
import { z } from "zod";

import { RATE_LIMITS } from "@/constants/security/rate-limits";
import { isModuleOn } from "@/lib/admin/modules/is-module-on";
import { staffHeaders } from "@/lib/admin/staff-headers";
import { guardStateChange } from "@/lib/api-proxy/guard-state-change";
import {
  jsonError,
  jsonErrorOf,
  jsonNoContent,
} from "@/lib/api-proxy/json-response";
import { readJsonBody } from "@/lib/api-proxy/read-json-body";
import { requestIdOf } from "@/lib/api-proxy/request-id";
import { tooManyRequests } from "@/lib/api-proxy/too-many-requests";
import { validationFailed } from "@/lib/api-proxy/validation-failed";
import { callDataSource } from "@/lib/data-source/call-data-source";
import { clientIp } from "@/lib/rate-limit/client-ip";
import { rateLimit } from "@/lib/rate-limit/rate-limiter";
import { isCommonPassword } from "@/lib/security/is-common-password";
import { acceptInviteSchema } from "@/validations/api/admin/staff-account-schemas";

// POST /auth/accept-invite { token, password } (BACKEND-ADMIN §4), without a session: same origin,
// 10 tries an hour per IP, no common password. The backend gives one answer for every bad token.
export async function staffAcceptInvite(request: NextRequest) {
  const requestId = requestIdOf(request.headers);
  const refuse = (status: number, code: string) =>
    jsonErrorOf(status, code, "This is not possible.", requestId);
  if (!isModuleOn("staff")) return refuse(404, "NOT_FOUND");
  const rejected = await guardStateChange(request, requestId, "deepAnalysis");
  if (rejected) return rejected;
  const ip = clientIp(request.headers);
  const limit = await rateLimit(RATE_LIMITS.staffInviteIp, ip);
  if (!limit.allowed) {
    return tooManyRequests(limit.retryAfterSeconds, requestId);
  }
  const parsed = acceptInviteSchema.safeParse(await readJsonBody(request));
  if (!parsed.success) return validationFailed(parsed.error, requestId);
  if (await isCommonPassword(parsed.data.password)) {
    return refuse(422, "PASSWORD_COMMON");
  }
  const result = await callDataSource(
    {
      method: "POST",
      path: "/admin/auth/accept-invite",
      body: parsed.data,
      headers: staffHeaders(request, requestId),
    },
    z.undefined(),
  );
  return result.ok
    ? jsonNoContent(requestId)
    : jsonError(result.error, requestId);
}
