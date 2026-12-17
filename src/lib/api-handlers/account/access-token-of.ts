import "server-only";

import type { NextRequest } from "next/server";

import { AUTH_COOKIE } from "@/constants/auth/cookie-names";
import { jsonErrorOf } from "@/lib/api-proxy/json-response";

// The access token for a signed-in /api/account call, or the 401 to send instead. The refresh
// cookie never reaches /api/account (its path is /api/auth), so the `sx` stamp tells whether a
// session exists: then 401 TOKEN_EXPIRED and the client refreshes and replays (§12).
export function accessTokenOf(request: NextRequest, requestId: string) {
  const token = request.cookies.get(AUTH_COOKIE.access)?.value;
  if (token) return { ok: true as const, token };
  const expired = request.cookies.has(AUTH_COOKIE.expiry);
  return {
    ok: false as const,
    response: expired
      ? jsonErrorOf(401, "TOKEN_EXPIRED", "Session expired.", requestId)
      : jsonErrorOf(401, "UNAUTHENTICATED", "Not signed in.", requestId),
  };
}
