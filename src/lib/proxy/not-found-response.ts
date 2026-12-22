import { NextResponse } from "next/server";
import type { NextRequest } from "next/server";

import { ownPageUrl } from "@/lib/proxy/own-page-url";
import type { StatusPageOptions } from "@/types/proxy/status-page";

// Status pages: a real status AND our page in the HTML (D-181, D-210; 403 /forbidden, D-087): the
// proxy fetches the prerendered page and returns its HTML with the status. A plain rewrite cannot
// do this: NextResponse.rewrite ignores `status` (tested, 200), and notFound() in the catch-all
// sends an empty shell that only fills in with JavaScript.
// The admin's status pages (/admin/403, /admin/page-not-found) are fetched with the value "admin",
// so the admin branch of proxy.ts lets them through (plan 19).
export const INTERNAL_HEADER = "x-internal-status-page";
const STATUS_PAGES = ["/page-not-found", "/forbidden"];

export async function statusPageResponse(
  request: NextRequest,
  pagePath: string,
  status: number,
  options: StatusPageOptions = {},
) {
  // Client data requests (RSC) for the same URL get the page's data; only HTML needs the status.
  if (request.headers.has("rsc")) {
    return NextResponse.rewrite(new URL(pagePath, request.url));
  }
  // The admin 403 page names the staff member's role, so it reads their cookies.
  const cookie = options.admin ? request.headers.get("cookie") : null;
  const page = await fetch(ownPageUrl(pagePath, request.url), {
    headers: {
      [INTERNAL_HEADER]: options.admin ? "admin" : "1",
      ...(cookie && { cookie }),
    },
  });
  return new NextResponse(page.body, {
    status,
    headers: { "content-type": "text/html; charset=utf-8" },
  });
}

export const notFoundResponse = (request: NextRequest) =>
  statusPageResponse(request, "/page-not-found", 404);

export function isInternalStatusPage(request: NextRequest) {
  return (
    request.headers.get(INTERNAL_HEADER) === "1" &&
    STATUS_PAGES.includes(request.nextUrl.pathname)
  );
}
