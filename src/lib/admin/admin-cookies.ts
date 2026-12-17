import "server-only";

import type { NextRequest, NextResponse } from "next/server";

import { ADMIN_COOKIE, ADMIN_COOKIE_OPTIONS } from "@/config/admin/cookies";
import { ADMIN_CHALLENGE_TTL_S } from "@/constants/admin/session";
import type { BackendTokens } from "@/types/api/auth-backend";

const secondsUntil = (epochMs: number) =>
  Math.max(1, Math.floor((epochMs - Date.now()) / 1000));

export function readAdminCookies(request: NextRequest) {
  const value = (name: string) => request.cookies.get(name)?.value || undefined;
  return {
    accessToken: value(ADMIN_COOKIE.access),
    refreshToken: value(ADMIN_COOKIE.refresh),
    challengeId: value(ADMIN_COOKIE.challenge),
  };
}

// Tokens → cookies; the body never carries them (§11.9). `adm_rt` and `adm_sx` are session
// cookies (no "Remember me" for staff, D-162); the 8 h cap is the backend's.
export function setAdminCookies(response: NextResponse, tokens: BackendTokens) {
  const { access, refresh, expiry } = ADMIN_COOKIE_OPTIONS;
  response.cookies.set(ADMIN_COOKIE.access, tokens.accessToken, {
    ...access,
    maxAge: secondsUntil(tokens.accessExpiresAt),
  });
  response.cookies.set(ADMIN_COOKIE.refresh, tokens.refreshToken, refresh);
  response.cookies.set(
    ADMIN_COOKIE.expiry,
    String(tokens.accessExpiresAt),
    expiry,
  );
  return clearChallengeCookie(response);
}

export function setChallengeCookie(
  response: NextResponse,
  challengeId: string,
) {
  response.cookies.set(ADMIN_COOKIE.challenge, challengeId, {
    ...ADMIN_COOKIE_OPTIONS.challenge,
    maxAge: ADMIN_CHALLENGE_TTL_S,
  });
  return response;
}

export function clearChallengeCookie(response: NextResponse) {
  response.cookies.set(ADMIN_COOKIE.challenge, "", {
    ...ADMIN_COOKIE_OPTIONS.challenge,
    maxAge: 0,
  });
  return response;
}

export function clearAdminCookies(response: NextResponse) {
  const { access, refresh, expiry } = ADMIN_COOKIE_OPTIONS;
  response.cookies.set(ADMIN_COOKIE.access, "", { ...access, maxAge: 0 });
  response.cookies.set(ADMIN_COOKIE.refresh, "", { ...refresh, maxAge: 0 });
  response.cookies.set(ADMIN_COOKIE.expiry, "", { ...expiry, maxAge: 0 });
  return clearChallengeCookie(response);
}
