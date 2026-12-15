import "server-only";

import type { NextResponse } from "next/server";

import { AUTH_COOKIE_OPTIONS } from "@/config/auth/cookies";
import { AUTH_COOKIE } from "@/constants/auth/cookie-names";

// Expires all three auth cookies, each on the path it was set with (else the browser keeps it).
// The device session cookie (`cart_sid`) is left alone (D-082).
export function clearAuthCookies(response: NextResponse) {
  const gone = { maxAge: 0 };
  response.cookies.set(AUTH_COOKIE.access, "", {
    ...AUTH_COOKIE_OPTIONS.access,
    ...gone,
  });
  response.cookies.set(AUTH_COOKIE.refresh, "", {
    ...AUTH_COOKIE_OPTIONS.refresh,
    ...gone,
  });
  response.cookies.set(AUTH_COOKIE.expiry, "", {
    ...AUTH_COOKIE_OPTIONS.expiry,
    ...gone,
  });
  return response;
}
