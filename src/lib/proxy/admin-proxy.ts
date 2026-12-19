import { NextResponse } from "next/server";
import type { NextRequest } from "next/server";

import {
  ADMIN_API_PREFIX,
  ADMIN_PATH_HEADER,
  ADMIN_PAGE_PATTERNS,
  ADMIN_PRIVATE_PAGES,
  ADMIN_PUBLIC_PAGES,
} from "@/constants/admin/routes";
import { adminGate } from "@/lib/proxy/admin-gate";
import { isAdminIpAllowed } from "@/lib/proxy/admin-ip-allowed";
import { isInternalAdminStatusPage } from "@/lib/proxy/is-internal-admin-status-page";
import { statusPageResponse } from "@/lib/proxy/not-found-response";

const KNOWN_PAGES: readonly string[] = [
  ...ADMIN_PUBLIC_PAGES,
  ...ADMIN_PRIVATE_PAGES,
];

// The console layout reads the page's path for returnTo (layouts get no pathname).
const withPath = (request: NextRequest) => {
  const { pathname, search } = request.nextUrl;
  const headers = new Headers(request.headers);
  headers.set(ADMIN_PATH_HEADER, `${pathname}${search}`);
  return NextResponse.next({ request: { headers } });
};

// /admin and /admin/* (plan 19, D-269): IP allowlist (D-171) for pages and the staff API alike,
// the API straight to its handlers (each checks origin and permission), real 404/403 statuses,
// then the sign-in gate.
export async function adminProxy(request: NextRequest) {
  const { pathname } = request.nextUrl;
  // The proxy's own fetch of /admin/403 or /admin/page-not-found: the visitor already passed.
  if (isInternalAdminStatusPage(request)) return withPath(request);
  if (!isAdminIpAllowed(request, process.env.ADMIN_IP_ALLOWLIST)) {
    return new NextResponse(null, { status: 404 });
  }
  if (pathname.startsWith(ADMIN_API_PREFIX)) return NextResponse.next();
  if (
    !KNOWN_PAGES.includes(pathname) &&
    !ADMIN_PAGE_PATTERNS.some((pattern) => pattern.test(pathname))
  ) {
    return statusPageResponse(request, "/admin/page-not-found", 404, {
      admin: true,
    });
  }
  const gate = adminGate(request);
  if (gate) return gate;
  if (pathname === "/admin/403") {
    return statusPageResponse(request, "/admin/403", 403, { admin: true });
  }
  return withPath(request);
}
