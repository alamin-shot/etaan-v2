import { NextResponse } from "next/server";

import type { NextRequest } from "next/server";
import { ADMIN_ROUTE_PREFIX } from "@/constants/admin/routes";
import { DEMO_ROUTE_SEGMENT } from "@/constants/demo/demo-routes";
import { DEV_ROUTE_SEGMENT } from "@/constants/dev-ui/dev-routes";
import { isDemoEnabled } from "@/lib/demo/is-demo-enabled";
import { demoMailboxCookie } from "@/lib/proxy/demo-mailbox-cookie";
import { checkCatalogItem } from "@/lib/proxy/check-catalog-item";
import { legacyLocaleRedirect } from "@/lib/proxy/legacy-locale-redirect";
import { adminProxy } from "@/lib/proxy/admin-proxy";
import { answerAddress } from "@/lib/proxy/answer-address";
import { authGate } from "@/lib/proxy/auth-gate";
import { isMissingCollection } from "@/lib/proxy/is-missing-collection";
import { isOwnPage } from "@/lib/proxy/is-own-page";
import { isInternalAdminStatusPage } from "@/lib/proxy/is-internal-admin-status-page";
import {
  isInternalStatusPage,
  notFoundResponse,
  statusPageResponse,
} from "@/lib/proxy/not-found-response";
import { isServerFunctionCall } from "@/lib/server-functions/is-server-function-call";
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

// Demo mailbox id for this browser (D-229, D-237); mocks outside production only.
const passOn = (request: NextRequest) =>
  (isDemoEnabled() && demoMailboxCookie(request)) || NextResponse.next();

function isClosedDemoPath(pathname: string) {
  return pathname.split("/")[1] === DEMO_ROUTE_SEGMENT && !isDemoEnabled();
}

// The admin under /admin (D-269), old language URLs (D-238), real 404s (D-181), 403 page and route
// protection (D-087, D-234).
export async function proxy(request: NextRequest) {
  const { pathname } = request.nextUrl;

  // Admin pages and staff calls: their own branch, never the shop's catalogue or sign-in checks.
  if (isAdminPath(pathname) || isInternalAdminStatusPage(request)) {
    return adminProxy(request);
  }

  // Old /en and /bn URLs → the same page without the prefix, before any 404 logic (D-238).
  const legacy = legacyLocaleRedirect(request);
  if (legacy) return legacy;

  if (isInternalStatusPage(request)) return NextResponse.next();
  // The browser's calls are posted to its current page (D-297), whatever that page is; each handler
  // checks the caller itself.
  if (isServerFunctionCall(request)) return passOn(request);
  const answer = await answerAddress(request);
  if (answer) return answer;

  const devInProduction =
    process.env.NODE_ENV === "production" && isDevPath(pathname);
  if (
    devInProduction ||
    isClosedDemoPath(pathname) ||
    (classifyPath(pathname) === "unknown" && !(await isOwnPage(pathname))) ||
    (await isMissingCollection(pathname))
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

  return passOn(request);
}

export const config = {
  matcher: ["/((?!_next/static|_next/image|favicon.ico).*)"],
};
