import "server-only";

import type { NextRequest } from "next/server";

import { AUTH_COOKIE } from "@/constants/auth/cookie-names";

// The tokens the browser sent, if any. `rt` arrives only on /api/auth/* (its cookie path).
export function readAuthCookies(request: NextRequest) {
  return {
    accessToken: request.cookies.get(AUTH_COOKIE.access)?.value || undefined,
    refreshToken: request.cookies.get(AUTH_COOKIE.refresh)?.value || undefined,
  };
}
