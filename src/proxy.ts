import { NextResponse } from "next/server";

import type { NextRequest } from "next/server";
import { isAdminHost } from "@/config/hosts";
import { DEFAULT_LOCALE } from "@/constants/locales";

const ADMIN_PREFIX = "/admin";

function isAdminPath(pathname: string) {
  return pathname === ADMIN_PREFIX || pathname.startsWith(`${ADMIN_PREFIX}/`);
}

// Milestone 0: host split only (D-147). Locale negotiation and auth arrive in M2 and M5.
export function proxy(request: NextRequest) {
  const { pathname } = request.nextUrl;

  if (isAdminHost(request.headers.get("host"))) {
    const url = request.nextUrl.clone();
    url.pathname =
      pathname === "/" ? ADMIN_PREFIX : `${ADMIN_PREFIX}${pathname}`;
    return NextResponse.rewrite(url);
  }

  if (isAdminPath(pathname)) {
    return new NextResponse(null, { status: 404 });
  }

  if (pathname === "/") {
    const url = request.nextUrl.clone();
    url.pathname = `/${DEFAULT_LOCALE}`;
    return NextResponse.redirect(url);
  }

  return NextResponse.next();
}

export const config = {
  matcher: ["/((?!_next/static|_next/image|favicon.ico).*)"],
};
