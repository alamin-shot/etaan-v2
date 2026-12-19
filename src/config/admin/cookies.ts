import {
  ADMIN_COOKIE,
  ADMIN_COOKIE_PATH,
} from "@/constants/admin/cookie-names";

export { ADMIN_COOKIE };

const base = {
  secure: true,
  path: ADMIN_COOKIE_PATH,
  sameSite: "strict",
} as const;

// Path=/admin + SameSite=Strict for every staff cookie (D-269): never sent to shop pages, never on
// a request from another site. No Max-Age on the session ones: they end with the browser (D-162).
export const ADMIN_COOKIE_OPTIONS = {
  access: { ...base, httpOnly: true },
  refresh: { ...base, httpOnly: true },
  // Readable on purpose: only the access expiry time (same idea as the shop's `sx`).
  expiry: { ...base, httpOnly: false },
  challenge: { ...base, httpOnly: true },
} as const;
