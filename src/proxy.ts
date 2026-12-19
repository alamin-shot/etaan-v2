import { NextResponse } from "next/server";

import type { NextRequest } from "next/server";
import { isAdminHost } from "@/config/hosts";
import { ADMIN_API_PREFIX, ADMIN_ROUTE_PREFIX } from "@/constants/admin/routes";
import { DEMO_ROUTE_SEGMENT } from "@/constants/demo/demo-routes";
import { DEV_ROUTE_SEGMENT } from "@/constants/dev-ui/dev-routes";
import { isDemoEnabled } from "@/lib/demo/is-demo-enabled";
import { demoMailboxCookie } from "@/lib/proxy/demo-mailbox-cookie";
import { checkCatalogItem } from "@/lib/proxy/check-catalog-item";
import { legacyLocaleRedirect } from "@/lib/proxy/legacy-locale-redirect";
import { adminProxy } from "@/lib/proxy/admin-proxy";
import { authGate } from "@/lib/proxy/auth-gate";
import { isInternalAdminStatusPage } from "@/lib/proxy/is-internal-admin-status-page";
import {
  isInternalStatusPage,
  notFoundResponse,
  statusPageResponse,
} from "@/lib/proxy/not-found-response";
import { classifyPath } from "@/lib/routing/classify-path";

function isAdminPath(pathname: string) {
  return (
    pathname === ADMIN_ROUTE_PREFIX ||
    pathname.startsWith(`${ADMIN_ROUTE_PREFIX}/`)
  );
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

  if (
    isAdminHost(request.headers.get("host")) ||
    isInternalAdminStatusPage(request)
  ) {
    return adminProxy(request);
  }

  // Admin pages and the staff BFF exist only on the admin host (D-147).
  if (isAdminPath(pathname) || pathname.startsWith(ADMIN_API_PREFIX)) {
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
  const item = await checkCatalogItem(request);
  if (item.kind === "missing") return notFoundResponse(request);
  if (item.kind === "moved") {
    const url = request.nextUrl.clone();
    url.pathname = item.to;
    return NextResponse.redirect(url, 308);
  }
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
