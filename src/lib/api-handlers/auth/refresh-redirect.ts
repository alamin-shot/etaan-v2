import "server-only";

import { NextResponse } from "next/server";
import type { NextRequest } from "next/server";

import { forwardHeaders } from "@/lib/api-proxy/forward-headers";
import { requestIdOf } from "@/lib/api-proxy/request-id";
import { clearAuthCookies } from "@/lib/auth/clear-auth-cookies";
import { loginUrl } from "@/lib/auth/login-url";
import { readAuthCookies } from "@/lib/auth/read-auth-cookies";
import { safeReturnTo } from "@/lib/auth/safe-return-to";
import { setAuthCookies } from "@/lib/auth/set-auth-cookies";
import { callDataSource } from "@/lib/data-source/call-data-source";
import { backendRefreshResponseSchema } from "@/validations/api/auth/token-schemas";

const go = (request: NextRequest, path: string) =>
  NextResponse.redirect(new URL(path, request.url), 303);

// GET /api/auth/refresh?returnTo= (D-234): proxy.ts sends a protected page here when `at` is gone
// but the `sx` stamp says a session exists. New tokens → 303 back to the checked returnTo. The
// session is over (401/403) → cookies cleared, 303 to login with reason=expired. No `rt` or a
// passing backend failure → login without clearing anything, so a live session is never ended.
// A top-level GET is safe here: `rt` is SameSite=Strict, so another site cannot trigger a rotation.
export async function refreshRedirect(request: NextRequest) {
  const requestId = requestIdOf(request.headers);
  const returnTo = safeReturnTo(request.nextUrl.searchParams.get("returnTo"));
  const { refreshToken } = readAuthCookies(request);
  if (!refreshToken) return go(request, loginUrl(returnTo, ""));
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
    return setAuthCookies(go(request, returnTo), result.data.tokens);
  }
  const ended = result.error.status === 401 || result.error.status === 403;
  return ended
    ? clearAuthCookies(go(request, loginUrl(returnTo, "", "expired")))
    : go(request, loginUrl(returnTo, ""));
}
