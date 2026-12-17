import { NextResponse } from "next/server";
import type { NextRequest } from "next/server";

// Status pages: a real status AND our page in the HTML (D-181, D-210; 403 /forbidden, D-087): the
// proxy fetches the prerendered page and returns its HTML with the status. A plain rewrite cannot
// do this: NextResponse.rewrite ignores `status` (tested, 200), and notFound() in the catch-all
// sends an empty shell that only fills in with JavaScript.
const INTERNAL_HEADER = "x-internal-status-page";
const STATUS_PAGES = ["/page-not-found", "/forbidden"];

export async function statusPageResponse(
  request: NextRequest,
  pagePath: string,
  status: number,
) {
  const target = new URL(pagePath, request.url);
  // Client data requests (RSC) for the same URL get the page's data; only HTML needs the status.
  if (request.headers.has("rsc")) return NextResponse.rewrite(target);
  const page = await fetch(target, { headers: { [INTERNAL_HEADER]: "1" } });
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
