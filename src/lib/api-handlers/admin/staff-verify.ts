import "server-only";

import type { NextRequest } from "next/server";

import {
  clearChallengeCookie,
  readAdminCookies,
  setAdminCookies,
} from "@/lib/admin/admin-cookies";
import { finishStaffSignIn } from "@/lib/admin/finish-staff-sign-in";
import { guardStateChange } from "@/lib/api-proxy/guard-state-change";
import {
  jsonData,
  jsonError,
  jsonErrorOf,
} from "@/lib/api-proxy/json-response";
import { readJsonBody } from "@/lib/api-proxy/read-json-body";
import { requestIdOf } from "@/lib/api-proxy/request-id";
import { validationFailed } from "@/lib/api-proxy/validation-failed";
import { staffVerifyRequestSchema } from "@/validations/api/admin/auth-schemas";

const ENDED = new Set(["CODE_TOO_MANY", "CHALLENGE_EXPIRED"]);

// POST /auth/verify-2fa { code }: the challenge id comes from the `adm_2fa` cookie.
// Success → staff cookies + { staff }. A used-up or expired challenge clears the cookie, so the
// next step is a fresh sign-in (5 tries per challenge, D-250 Q6).
export async function staffVerify(request: NextRequest) {
  const requestId = requestIdOf(request.headers);
  const rejected = await guardStateChange(request, requestId);
  if (rejected) return rejected;
  const parsed = staffVerifyRequestSchema.safeParse(
    await readJsonBody(request),
  );
  if (!parsed.success) return validationFailed(parsed.error, requestId);
  const { challengeId } = readAdminCookies(request);
  if (!challengeId) {
    return jsonErrorOf(401, "CHALLENGE_EXPIRED", "Sign in again.", requestId);
  }
  const result = await finishStaffSignIn(
    request,
    requestId,
    challengeId,
    parsed.data.code,
  );
  if (!result.ok) {
    const response = jsonError(result.error, requestId);
    return ENDED.has(result.error.code)
      ? clearChallengeCookie(response)
      : response;
  }
  return setAdminCookies(
    jsonData({ staff: result.data.staff }, undefined, requestId),
    result.data.tokens,
  );
}
