import type { NextRequest } from "next/server";

import { ADMIN_STATUS_PAGES } from "@/constants/admin/routes";
import { INTERNAL_HEADER } from "@/lib/proxy/not-found-response";

// The proxy's own fetch of an admin status page (/admin/403, /admin/page-not-found). Only these
// two pages: each checks the visitor again on the server, so a forged marker shows nothing private.
export function isInternalAdminStatusPage(request: NextRequest) {
  return (
    request.headers.get(INTERNAL_HEADER) === "admin" &&
    ADMIN_STATUS_PAGES.some((page) => page === request.nextUrl.pathname)
  );
}
