import { NextResponse } from "next/server";
import type { NextRequest } from "next/server";

import { ADMIN_COOKIE } from "@/config/admin/cookies";
import { ADMIN_PUBLIC_PAGES } from "@/constants/admin/routes";
import { adminLoginUrl, adminRefreshUrl } from "@/lib/admin/admin-login-url";

const isPublicPage = (path: string) =>
  ADMIN_PUBLIC_PAGES.some((page) => page === path);

// Staff route protection, a first check only (D-149 layer 1): pages check again with
// requireStaff. Signed in on a sign-in page → the overview. No `adm_at`: the `adm_sx` stamp →
// renew first; none → /login?returnTo. /login/2fa without a pending challenge → /login.
export function adminGate(request: NextRequest) {
  const { pathname, search } = request.nextUrl;
  const has = (name: string) => request.cookies.has(name);
  const redirect = (path: string) =>
    NextResponse.redirect(new URL(path, request.url));
  const signedIn = has(ADMIN_COOKIE.access);
  if (isPublicPage(pathname)) {
    if (signedIn) return redirect("/");
    if (pathname === "/login/2fa" && !has(ADMIN_COOKIE.challenge)) {
      return redirect(adminLoginUrl("/"));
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
