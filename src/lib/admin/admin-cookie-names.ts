import {
  ADMIN_COOKIE_BASE,
  HOST_COOKIE_PREFIX,
} from "@/constants/admin/cookie-names";
import type { AdminCookieFlags, AdminCookieNames } from "@/types/admin/cookies";

// Staff cookie names (D-147, D-250). `__Host-` = Secure, Path=/, no Domain: the browser keeps the
// cookie on the admin host only. Plain names only when ADMIN_DEV_COOKIES=true and NOT on Vercel,
// so a production or preview deployment can never use them, whatever the flag says.
export function adminCookieNames(flags: AdminCookieFlags): AdminCookieNames {
  const plain = flags.devCookies === "true" && !flags.vercelEnv;
  const prefix = plain ? "" : HOST_COOKIE_PREFIX;
  return {
    access: `${prefix}${ADMIN_COOKIE_BASE.access}`,
    refresh: `${prefix}${ADMIN_COOKIE_BASE.refresh}`,
    expiry: `${prefix}${ADMIN_COOKIE_BASE.expiry}`,
    challenge: `${prefix}${ADMIN_COOKIE_BASE.challenge}`,
    secure: !plain,
  };
}
