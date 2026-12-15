import { NextResponse } from "next/server";

import type { NextRequest } from "next/server";
import { isAdminHost } from "@/config/hosts";
import { DEMO_ROUTE_SEGMENT } from "@/constants/demo/demo-routes";
import { DEV_ROUTE_SEGMENT } from "@/constants/dev-ui/dev-routes";
import { isDemoEnabled } from "@/lib/demo/is-demo-enabled";
import { negotiateLocale } from "@/lib/i18n/negotiate-locale";
import { isMissingItem } from "@/lib/proxy/is-missing-item";
import {
  isInternalNotFound,
  notFoundResponse,
} from "@/lib/proxy/not-found-response";
import { classifyPath } from "@/lib/routing/classify-path";

const ADMIN_PREFIX = "/admin";

function isAdminPath(pathname: string) {
  return pathname === ADMIN_PREFIX || pathname.startsWith(`${ADMIN_PREFIX}/`);
}

// Dev-only pages (/<locale>/dev/...) get a real 404 status in production builds (D-193).
function isDevPath(pathname: string) {
  return pathname.split("/")[2] === DEV_ROUTE_SEGMENT;
}

// Demo pages (D-229): only on mocks outside production, previews included.
function isClosedDemoPath(pathname: string) {
  return (
    pathname.split("/")[2] === DEMO_ROUTE_SEGMENT &&
    !isDemoEnabled({
      MOCK_BACKEND: process.env.MOCK_BACKEND,
      VERCEL_ENV: process.env.VERCEL_ENV,
    })
  );
}

// Host split (D-147); `/` → language from Accept-Language (M2, D-071). Auth arrives in M5.
export async function proxy(request: NextRequest) {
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
    url.pathname = `/${negotiateLocale(request.headers.get("accept-language"))}`;
    const response = NextResponse.redirect(url);
    // The target depends on the language header, so caches must key on it.
    response.headers.set("Vary", "Accept-Language");
    return response;
  }

  if (isInternalNotFound(request)) return NextResponse.next();

  const devInProduction =
    process.env.NODE_ENV === "production" && isDevPath(pathname);
  if (
    devInProduction ||
    isClosedDemoPath(pathname) ||
    classifyPath(pathname) === "unknown"
  ) {
    return notFoundResponse(request);
  }
  if (await isMissingItem(request)) return notFoundResponse(request);

  return NextResponse.next();
}

export const config = {
  matcher: ["/((?!_next/static|_next/image|favicon.ico).*)"],
};
