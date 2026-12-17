import { NextResponse } from "next/server";
import type { NextRequest } from "next/server";

import { AUTH_COOKIE } from "@/constants/auth/cookie-names";
import { isPrivatePath } from "@/lib/auth/is-private-path";
import { loginUrl } from "@/lib/auth/login-url";
import { refreshUrl } from "@/lib/auth/refresh-url";

// Route protection in proxy.ts (plan 14 §4, D-234), a first check only: pages check the session
// again on the server (requireUser). Protected page without `at`: a session stamp (`sx`) → renew
// it first; none → login with returnTo. Signed in (`at`) on /login → /account.
export function authGate(request: NextRequest) {
  const { pathname, search } = request.nextUrl;
  const signedIn = request.cookies.has(AUTH_COOKIE.access);
  if (pathname === "/login" && signedIn) {
    return NextResponse.redirect(new URL("/account", request.url));
  }
  if (!isPrivatePath(pathname) || signedIn) return null;
  const target = request.cookies.has(AUTH_COOKIE.expiry)
    ? refreshUrl(`${pathname}${search}`)
    : loginUrl(pathname, search);
  return NextResponse.redirect(new URL(target, request.url));
}
