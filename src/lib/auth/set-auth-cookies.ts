import "server-only";

import type { NextResponse } from "next/server";

import { AUTH_COOKIE_OPTIONS } from "@/config/auth/cookies";
import { AUTH_COOKIE } from "@/constants/auth/cookie-names";
import type { BackendTokens } from "@/types/api/auth-backend";

const secondsUntil = (epochMs: number, now: number) =>
  Math.max(1, Math.floor((epochMs - now) / 1000));

// Tokens → cookies on our response; the body never carries them (§11.9). "Remember me" off makes
// `rt` and `sx` session cookies (no Max-Age, D-088). `sx` lives as long as `rt`, so the browser
// knows a session exists after `at` has expired and can refresh (D-227 Q1).
export function setAuthCookies(response: NextResponse, tokens: BackendTokens) {
  const now = Date.now();
  const sessionAge = tokens.remember
    ? { maxAge: secondsUntil(tokens.refreshExpiresAt, now) }
    : {};
  response.cookies.set(AUTH_COOKIE.access, tokens.accessToken, {
    ...AUTH_COOKIE_OPTIONS.access,
    maxAge: secondsUntil(tokens.accessExpiresAt, now),
  });
  response.cookies.set(AUTH_COOKIE.refresh, tokens.refreshToken, {
    ...AUTH_COOKIE_OPTIONS.refresh,
    ...sessionAge,
  });
  response.cookies.set(AUTH_COOKIE.expiry, String(tokens.accessExpiresAt), {
    ...AUTH_COOKIE_OPTIONS.expiry,
    ...sessionAge,
  });
  return response;
}
