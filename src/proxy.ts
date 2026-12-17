import { NextResponse } from "next/server";

import type { NextRequest } from "next/server";
import { isAdminHost } from "@/config/hosts";
import { DEMO_ROUTE_SEGMENT } from "@/constants/demo/demo-routes";
import { DEV_ROUTE_SEGMENT } from "@/constants/dev-ui/dev-routes";
import { isDemoEnabled } from "@/lib/demo/is-demo-enabled";
import { demoMailboxCookie } from "@/lib/proxy/demo-mailbox-cookie";
import { isMissingItem } from "@/lib/proxy/is-missing-item";
import { legacyLocaleRedirect } from "@/lib/proxy/legacy-locale-redirect";
import { authGate } from "@/lib/proxy/auth-gate";
import {
  isInternalStatusPage,
  notFoundResponse,
  statusPageResponse,
} from "@/lib/proxy/not-found-response";
import { classifyPath } from "@/lib/routing/classify-path";

const ADMIN_PREFIX = "/admin";

function isAdminPath(pathname: string) {
  return pathname === ADMIN_PREFIX || pathname.startsWith(`${ADMIN_PREFIX}/`);
}

// Dev-only pages (/dev/...) get a real 404 status in production builds (D-193).
function isDevPath(pathname: string) {
  return pathname.split("/")[1] === DEV_ROUTE_SEGMENT;
}

// Demo pages (D-229): only on mocks outside production, previews included.
const demoEnabled = () =>
  isDemoEnabled({
    MOCK_BACKEND: process.env.MOCK_BACKEND,
    VERCEL_ENV: process.env.VERCEL_ENV,
  });

function isClosedDemoPath(pathname: string) {
  return pathname.split("/")[1] === DEMO_ROUTE_SEGMENT && !demoEnabled();
}

// Host split (D-147), old language URLs (D-238), real 404s (D-181), 403 page and route
// protection (D-087, D-234).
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

  // Old /en and /bn URLs → the same page without the prefix, before any 404 logic (D-238).
  const legacy = legacyLocaleRedirect(request);
  if (legacy) return legacy;

  if (isInternalStatusPage(request)) return NextResponse.next();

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
  if (pathname === "/forbidden") {
    return statusPageResponse(request, "/forbidden", 403);
  }
  const gate = authGate(request);
  if (gate) return gate;

  // Demo mailbox id for this browser (D-229, D-237); mocks outside production only.
  return (demoEnabled() && demoMailboxCookie(request)) || NextResponse.next();
}

export const config = {
  matcher: ["/((?!_next/static|_next/image|favicon.ico).*)"],
};
