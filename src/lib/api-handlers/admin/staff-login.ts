import "server-only";

import type { NextRequest } from "next/server";

import { RATE_LIMITS } from "@/constants/security/rate-limits";
import { setAdminCookies, setChallengeCookie } from "@/lib/admin/admin-cookies";
import { finishStaffSignIn } from "@/lib/admin/finish-staff-sign-in";
import { staffHeaders } from "@/lib/admin/staff-headers";
import { checkLimits } from "@/lib/api-handlers/auth/check-limits";
import { byIdentity } from "@/lib/api-handlers/auth/limit-keys";
import { guardStateChange } from "@/lib/api-proxy/guard-state-change";
import { jsonData, jsonError } from "@/lib/api-proxy/json-response";
import { readJsonBody } from "@/lib/api-proxy/read-json-body";
import { requestIdOf } from "@/lib/api-proxy/request-id";
import { tooManyRequests } from "@/lib/api-proxy/too-many-requests";
import { validationFailed } from "@/lib/api-proxy/validation-failed";
import { clientIp } from "@/lib/rate-limit/client-ip";
import { callDataSource } from "@/lib/data-source/call-data-source";
import {
  backendStaffChallengeSchema,
  staffLoginRequestSchema,
} from "@/validations/api/admin/auth-schemas";
import type { StaffLoginRequest } from "@/types/api/admin/auth";

// POST /auth/login { email, password } (plan 16 §3): origin → BotID Deep → Zod →
// limits (D-250 Q6) → backend (which adds the D-121 delay). A challenge → httpOnly `adm_2fa`
// cookie and { next: "2fa" }; the browser never sees the challenge id.
// Two-step sign-in off in the backend (D-308): we finish the sign-in here. The browser still opens
// the code page, and adminGate sends signed-in staff straight on to returnTo.
export async function staffLogin(request: NextRequest) {
  const requestId = requestIdOf(request.headers);
  const rejected = await guardStateChange(request, requestId, "deepAnalysis");
  if (rejected) return rejected;
  const parsed = staffLoginRequestSchema.safeParse(await readJsonBody(request));
  if (!parsed.success) return validationFailed(parsed.error, requestId);
  const limited = await checkLimits<StaffLoginRequest>(request, parsed.data, [
    { rule: RATE_LIMITS.staffLoginGlobal, key: () => "all" },
    { rule: RATE_LIMITS.staffLoginIp, key: (req) => clientIp(req.headers) },
    {
      rule: RATE_LIMITS.staffLoginAccount,
      key: (_, body) => byIdentity(body.email.trim().toLowerCase()),
    },
  ]);
  if (limited) return tooManyRequests(limited.retryAfterSeconds, requestId);
  const result = await callDataSource(
    {
      method: "POST",
      path: "/admin/auth/login",
      body: parsed.data,
      headers: staffHeaders(request, requestId),
    },
    backendStaffChallengeSchema,
  );
  if (!result.ok) return jsonError(result.error, requestId);
  const { challengeId, codeRequired, enroll } = result.data;
  const setup = codeRequired && enroll ? { enroll } : {};
  const answer = jsonData({ next: "2fa", ...setup }, undefined, requestId);
  if (codeRequired) return setChallengeCookie(answer, challengeId);
  const session = await finishStaffSignIn(request, requestId, challengeId);
  if (!session.ok) return jsonError(session.error, requestId);
  return setAdminCookies(answer, session.data.tokens);
}
