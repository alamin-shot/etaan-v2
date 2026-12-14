import { NextResponse } from "next/server";
import type { NextRequest } from "next/server";

import { isLocale } from "@/lib/i18n/is-locale";
import { negotiateLocale } from "@/lib/i18n/negotiate-locale";

// Unknown storefront URLs (and dev pages in production) get a real 404 status AND our page in the
// HTML (D-181, D-210): the proxy fetches the prerendered static 404 page and returns its HTML with
// status 404. A plain rewrite cannot do this: NextResponse.rewrite ignores `status` (tested, 200),
// and notFound() in the catch-all sends an empty shell that only fills in with JavaScript.
const INTERNAL_404_HEADER = "x-internal-not-found";

export async function notFoundResponse(request: NextRequest) {
  const first = request.nextUrl.pathname.split("/")[1] ?? "";
  const lang = isLocale(first)
    ? first
    : negotiateLocale(request.headers.get("accept-language"));
  const target = new URL(`/${lang}/page-not-found`, request.url);
  // Client data requests (RSC) for the same URL get the 404 page's data; only HTML needs the status.
  if (request.headers.has("rsc")) return NextResponse.rewrite(target);
  const page = await fetch(target, {
    headers: { [INTERNAL_404_HEADER]: "1" },
  });
  return new NextResponse(page.body, {
    status: 404,
    headers: { "content-type": "text/html; charset=utf-8" },
  });
}

export function isInternalNotFound(request: NextRequest) {
  return (
    request.headers.get(INTERNAL_404_HEADER) === "1" &&
    request.nextUrl.pathname.endsWith("/page-not-found")
  );
}
