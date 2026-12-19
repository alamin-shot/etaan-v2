import { NextResponse } from "next/server";
import type { NextRequest } from "next/server";

import { ADMIN_COOKIE } from "@/config/admin/cookies";
import { ADMIN_HOME, ADMIN_PUBLIC_PAGES } from "@/constants/admin/routes";
import { adminLoginUrl, adminRefreshUrl } from "@/lib/admin/admin-login-url";
import { safeAdminReturnTo } from "@/lib/admin/safe-admin-return-to";
import {
  needsSameSiteReload,
  sameSiteReload,
} from "@/lib/proxy/admin-same-site-reload";

const isPublicPage = (path: string) =>
  ADMIN_PUBLIC_PAGES.some((page) => page === path);

// Staff route protection, a first check only (D-149 layer 1): pages check again with
// requireStaff. A link opened from another site → one same-site reload first (D-269). Signed in
// on a sign-in page → its returnTo (else the overview). No `adm_at`: the `adm_sx` stamp →
// renew first; none → /admin/login?returnTo. /admin/login/2fa without a pending challenge →
// /admin/login.
export function adminGate(request: NextRequest) {
  const { pathname, search } = request.nextUrl;
  const has = (name: string) => request.cookies.has(name);
  const redirect = (path: string) =>
    NextResponse.redirect(new URL(path, request.url));
  const signedIn = has(ADMIN_COOKIE.access);
  if (!signedIn && !has(ADMIN_COOKIE.expiry) && needsSameSiteReload(request)) {
    return sameSiteReload();
  }
  if (isPublicPage(pathname)) {
    if (signedIn) {
      const returnTo = request.nextUrl.searchParams.get("returnTo");
      return redirect(returnTo ? safeAdminReturnTo(returnTo) : ADMIN_HOME);
    }
    if (pathname === "/admin/login/2fa" && !has(ADMIN_COOKIE.challenge)) {
      return redirect(adminLoginUrl(ADMIN_HOME));
    }
    return null;
  }
  if (signedIn) return null;
  const returnTo = `${pathname}${search}`;
  return redirect(
    has(ADMIN_COOKIE.expiry)
      ? adminRefreshUrl(returnTo)
      : adminLoginUrl(returnTo),
  );
}
