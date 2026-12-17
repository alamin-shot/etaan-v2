import "server-only";

import type { NextRequest, NextResponse } from "next/server";

import { AUTH_COOKIE_OPTIONS } from "@/config/auth/cookies";
import { OAUTH_TX_COOKIE } from "@/constants/auth/oauth";
import { oauthTxSchema } from "@/validations/api/auth/oauth-schemas";
import type { OauthTx } from "@/types/auth/oauth";

// The `oauth_tx` cookie (Part 3 §1): httpOnly, only sent to /api/auth/oauth, 10 minutes.
export function setOauthTx(response: NextResponse, tx: OauthTx) {
  response.cookies.set(
    OAUTH_TX_COOKIE,
    JSON.stringify(tx),
    AUTH_COOKIE_OPTIONS.oauthTx,
  );
  return response;
}

export function readOauthTx(request: NextRequest): OauthTx | null {
  const raw = request.cookies.get(OAUTH_TX_COOKIE)?.value;
  if (!raw) return null;
  try {
    const parsed = oauthTxSchema.safeParse(JSON.parse(raw));
    return parsed.success ? parsed.data : null;
  } catch {
    return null;
  }
}

// Used once: cleared on every callback, whatever the outcome.
export function clearOauthTx(response: NextResponse) {
  response.cookies.set(OAUTH_TX_COOKIE, "", {
    ...AUTH_COOKIE_OPTIONS.oauthTx,
    maxAge: 0,
  });
  return response;
}
