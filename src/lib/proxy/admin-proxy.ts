import { NextResponse } from "next/server";
import type { NextRequest } from "next/server";

import {
  ADMIN_API_PREFIX,
  ADMIN_PATH_HEADER,
  ADMIN_PAGE_PATTERNS,
  ADMIN_PRIVATE_PAGES,
  ADMIN_PUBLIC_PAGES,
  ADMIN_ROUTE_PREFIX,
  BOTID_PATH_PREFIX,
} from "@/constants/admin/routes";
import { adminGate } from "@/lib/proxy/admin-gate";
import { isAdminIpAllowed } from "@/lib/proxy/admin-ip-allowed";
import { isInternalAdminStatusPage } from "@/lib/proxy/is-internal-admin-status-page";
import { statusPageResponse } from "@/lib/proxy/not-found-response";

const KNOWN_PAGES: readonly string[] = [
  ...ADMIN_PUBLIC_PAGES,
  ...ADMIN_PRIVATE_PAGES,
];

const toAdmin = (request: NextRequest) => {
  const url = request.nextUrl.clone();
  const { pathname } = url;
  url.pathname =
    pathname === "/" ? ADMIN_ROUTE_PREFIX : `${ADMIN_ROUTE_PREFIX}${pathname}`;
  // The console layout reads the staff URL for returnTo (layouts get no pathname).
  const headers = new Headers(request.headers);
  headers.set(ADMIN_PATH_HEADER, `${pathname}${url.search}`);
  return NextResponse.rewrite(url, { request: { headers } });
};

// The admin host (D-147, plan 16 §2): IP allowlist, BFF and BotID paths through, robots, real
// 404/403 statuses, the sign-in gate, then a rewrite to /admin/*.
export async function adminProxy(request: NextRequest) {
  const { pathname } = request.nextUrl;
  // The proxy's own fetch of /403 or /page-not-found: the visitor already passed the checks.
  if (isInternalAdminStatusPage(request)) return toAdmin(request);
  if (!isAdminIpAllowed(request, process.env.ADMIN_IP_ALLOWLIST)) {
    return new NextResponse(null, { status: 404 });
  }
  if (
    pathname.startsWith(ADMIN_API_PREFIX) ||
    pathname.startsWith(BOTID_PATH_PREFIX) ||
    pathname.startsWith("/_next/") ||
    pathname.startsWith("/mock/") || // demo product photos (mock backend only)
    pathname.startsWith("/api/media/") || // uploaded photos (mock backend only)
    pathname.startsWith("/__nextjs")
  ) {
    return NextResponse.next();
  }
  if (pathname.startsWith("/api/"))
    return new NextResponse(null, { status: 404 });
  // Typed-route links name admin pages by their app path (/admin/403); staff URLs drop it.
  if (pathname.startsWith(`${ADMIN_ROUTE_PREFIX}/`)) {
    const url = request.nextUrl.clone();
    url.pathname = pathname.slice(ADMIN_ROUTE_PREFIX.length);
    return NextResponse.redirect(url);
  }
  if (pathname === "/robots.txt") return toAdmin(request);
  if (
    !KNOWN_PAGES.includes(pathname) &&
    !ADMIN_PAGE_PATTERNS.some((pattern) => pattern.test(pathname))
  ) {
    return statusPageResponse(request, "/page-not-found", 404, { admin: true });
  }
  const gate = adminGate(request);
  if (gate) return gate;
  if (pathname === "/403") {
    return statusPageResponse(request, "/403", 403, { admin: true });
  }
  return toAdmin(request);
}
