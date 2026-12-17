import { publicEnv } from "@/config/env-public";
import { OAUTH_COOKIE_PATH, OAUTH_TX_TTL_S } from "@/constants/auth/oauth";

// Cookie attributes (Part 3 §1). `Secure` follows the site URL: off only on http://localhost.
const secure = publicEnv.NEXT_PUBLIC_SITE_URL.startsWith("https:");

// The refresh token is sent only to the auth routes.
export const REFRESH_COOKIE_PATH = "/api/auth";

export const AUTH_COOKIE_OPTIONS = {
  access: { httpOnly: true, secure, sameSite: "lax", path: "/" },
  refresh: {
    httpOnly: true,
    secure,
    sameSite: "strict",
    path: REFRESH_COOKIE_PATH,
  },
  // Readable by browser JS on purpose: holds only the access expiry time (§12.11, D-227 Q1).
  expiry: { httpOnly: false, secure, sameSite: "lax", path: "/" },
  // Google/Facebook round trip (Part 3 §1): Lax so it comes back on the provider's redirect.
  oauthTx: {
    httpOnly: true,
    secure,
    sameSite: "lax",
    path: OAUTH_COOKIE_PATH,
    maxAge: OAUTH_TX_TTL_S,
  },
} as const;
