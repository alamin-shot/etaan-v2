import { NextResponse } from "next/server";
import type { NextRequest } from "next/server";

import {
  ADMIN_INVITE_PAGE,
  ADMIN_PATH_HEADER,
  ADMIN_PAGE_PATTERNS,
  ADMIN_PRIVATE_PAGES,
  ADMIN_PUBLIC_PAGES,
  ADMIN_RENEW_PATH,
} from "@/constants/admin/routes";
import { isSwitchedPage } from "@/lib/admin/modules/is-switched-page";
import { adminGate } from "@/lib/proxy/admin-gate";
import { answerAddress } from "@/lib/proxy/answer-address";
import { isAdminIpAllowed } from "@/lib/proxy/admin-ip-allowed";
import { isInternalAdminStatusPage } from "@/lib/proxy/is-internal-admin-status-page";
import { isServerFunctionCall } from "@/lib/server-functions/is-server-function-call";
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

// /admin and /admin/* (plan 19, D-269): IP allowlist (D-171) for everything; Server Function
// calls go straight on (each handler checks origin, session and permission itself); session renewal
// and the CSV file are answered here, real 404/403 statuses, then the sign-in gate.
export async function adminProxy(request: NextRequest) {
  const { pathname } = request.nextUrl;
  // The proxy's own fetch of /admin/403 or /admin/page-not-found: the visitor already passed.
  if (isInternalAdminStatusPage(request)) return withPath(request);
  if (!isAdminIpAllowed(request, process.env.ADMIN_IP_ALLOWLIST)) {
    return new NextResponse(null, { status: 404 });
  }
  if (isServerFunctionCall(request)) return NextResponse.next();
  if (pathname === ADMIN_RENEW_PATH) {
    return (await answerAddress(request)) ?? NextResponse.next();
  }
  if (
    !KNOWN_PAGES.includes(pathname) &&
    !ADMIN_PAGE_PATTERNS.some((pattern) => pattern.test(pathname)) &&
    !isSwitchedPage(pathname)
  ) {
    return statusPageResponse(request, "/admin/page-not-found", 404, {
      admin: true,
    });
  }
  // An invited colleague has no account yet: no sign-in gate (part "staff").
  if (pathname === ADMIN_INVITE_PAGE) return withPath(request);
  const gate = adminGate(request);
  if (gate) return gate;
  const answer = await answerAddress(request);
  if (answer) return answer;
  if (pathname === "/admin/403") {
    return statusPageResponse(request, "/admin/403", 403, { admin: true });
  }
  return withPath(request);
}
