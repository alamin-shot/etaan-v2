import "server-only";

import type { NextRequest } from "next/server";

import { forwardHeaders } from "@/lib/api-proxy/forward-headers";
import { guardStateChange } from "@/lib/api-proxy/guard-state-change";
import {
  jsonError,
  jsonErrorOf,
  jsonNoContent,
} from "@/lib/api-proxy/json-response";
import { requestIdOf } from "@/lib/api-proxy/request-id";
import { clearAuthCookies } from "@/lib/auth/clear-auth-cookies";
import { readAuthCookies } from "@/lib/auth/read-auth-cookies";
import { setAuthCookies } from "@/lib/auth/set-auth-cookies";
import { callDataSource } from "@/lib/data-source/call-data-source";
import { backendRefreshResponseSchema } from "@/validations/api/auth/token-schemas";

// POST /api/auth/refresh: the `rt` cookie → backend rotation → new cookies, 204 (§12).
// 401/403 = the session is over: cookies cleared, the client does not retry (§12.6).
// Network/5xx errors keep the cookies, so the client's retry with backoff can still succeed.
export async function refresh(request: NextRequest) {
  const requestId = requestIdOf(request.headers);
  const rejected = await guardStateChange(request, requestId);
  if (rejected) return rejected;
  const { refreshToken } = readAuthCookies(request);
  if (!refreshToken) {
    return clearAuthCookies(
      jsonErrorOf(401, "UNAUTHENTICATED", "Not signed in.", requestId),
    );
  }
  const result = await callDataSource(
    {
      method: "POST",
      path: "/auth/refresh",
      body: { refreshToken },
      headers: forwardHeaders(request, requestId),
    },
    backendRefreshResponseSchema,
  );
  if (result.ok) {
    return setAuthCookies(jsonNoContent(requestId), result.data.tokens);
  }
  const response = jsonError(result.error, requestId);
  const ended = result.error.status === 401 || result.error.status === 403;
  return ended ? clearAuthCookies(response) : response;
}
