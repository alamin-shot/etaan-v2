import { publicEnv } from "@/config/env-public";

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
} as const;
