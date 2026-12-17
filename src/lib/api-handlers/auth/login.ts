import "server-only";

import type { NextRequest } from "next/server";

import { RATE_LIMITS } from "@/constants/security/rate-limits";
import { authForwardHeaders } from "@/lib/auth/auth-forward-headers";
import { guardStateChange } from "@/lib/api-proxy/guard-state-change";
import { jsonData, jsonError } from "@/lib/api-proxy/json-response";
import { readJsonBody } from "@/lib/api-proxy/read-json-body";
import { requestIdOf } from "@/lib/api-proxy/request-id";
import { tooManyRequests } from "@/lib/api-proxy/too-many-requests";
import { validationFailed } from "@/lib/api-proxy/validation-failed";
import { setAuthCookies } from "@/lib/auth/set-auth-cookies";
import { callDataSource } from "@/lib/data-source/call-data-source";
import { clientIp } from "@/lib/rate-limit/client-ip";
import { rateLimit } from "@/lib/rate-limit/rate-limiter";
import { hashKey } from "@/lib/security/hash-key";
import { loginRequestSchema } from "@/validations/api/auth/login-schemas";
import { backendLoginResponseSchema } from "@/validations/api/auth/token-schemas";

// POST /api/auth/login: origin → BotID Deep (D-117) → Zod (§7.4) → limit IP + identity (D-090)
// → backend → tokens become cookies; the browser gets `{ user }` only (§11.9). Wrong email,
// phone or password all answer the same 401 (no enumeration, Part 3 §6).
export async function login(request: NextRequest) {
  const requestId = requestIdOf(request.headers);
  const rejected = await guardStateChange(request, requestId, "deepAnalysis");
  if (rejected) return rejected;
  const parsed = loginRequestSchema.safeParse(await readJsonBody(request));
  if (!parsed.success) return validationFailed(parsed.error, requestId);
  const identity = parsed.data.email ?? parsed.data.phone ?? "";
  const key = `${clientIp(request.headers)}:${await hashKey(identity)}`;
  const limit = await rateLimit(RATE_LIMITS.login, key);
  if (!limit.allowed) {
    return tooManyRequests(limit.retryAfterSeconds, requestId);
  }
  const result = await callDataSource(
    {
      method: "POST",
      path: "/auth/login",
      body: parsed.data,
      headers: authForwardHeaders(request, requestId),
    },
    backendLoginResponseSchema,
  );
  if (!result.ok) return jsonError(result.error, requestId);
  const response = jsonData({ user: result.data.user }, undefined, requestId);
  return setAuthCookies(response, result.data.tokens);
}
