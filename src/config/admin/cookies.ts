import { adminCookieNames } from "@/lib/admin/admin-cookie-names";

// Read straight from process.env, like config/hosts.ts, so proxy.ts can use it too. The env rules
// refuse ADMIN_DEV_COOKIES on Vercel (env-rules.ts).
export const ADMIN_COOKIE = adminCookieNames({
  devCookies: process.env.ADMIN_DEV_COOKIES,
  vercelEnv: process.env.VERCEL_ENV,
});

const base = { secure: ADMIN_COOKIE.secure, path: "/" } as const;

// `__Host-` forces Path=/, so the refresh token cannot be limited to /api/admin/auth; Strict keeps
// it off every cross-site request. No Max-Age anywhere: staff cookies end with the browser (D-162).
export const ADMIN_COOKIE_OPTIONS = {
  access: { ...base, httpOnly: true, sameSite: "lax" },
  refresh: { ...base, httpOnly: true, sameSite: "strict" },
  // Readable on purpose: only the access expiry time (same idea as the shop's `sx`).
  expiry: { ...base, httpOnly: false, sameSite: "lax" },
  challenge: { ...base, httpOnly: true, sameSite: "strict" },
} as const;
