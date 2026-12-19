import { NextResponse } from "next/server";
import type { NextRequest } from "next/server";

// A page opened from another site (a link in email or chat) arrives without the staff cookies:
// they are SameSite=Strict (D-269). Instead of the sign-in page, such a first visit gets this tiny
// page, which reloads the same address once. The reload starts on our own site, so the browser
// sends the cookies and a signed-in staff member lands on the page. The reload is same-site, so
// it can never loop. Only for a top-level GET navigation; never for the staff API.
export function needsSameSiteReload(request: NextRequest) {
  const { headers, method } = request;
  return (
    method === "GET" &&
    headers.get("sec-fetch-site") === "cross-site" &&
    headers.get("sec-fetch-mode") === "navigate" &&
    headers.get("sec-fetch-dest") === "document"
  );
}

const PAGE =
  '<!doctype html><html lang="en"><head><meta charset="utf-8">' +
  '<meta http-equiv="refresh" content="0"><meta name="robots" content="noindex">' +
  "<title>Etaan admin</title></head><body></body></html>";

export const sameSiteReload = () =>
  new NextResponse(PAGE, {
    status: 200,
    headers: {
      "content-type": "text/html; charset=utf-8",
      "cache-control": "no-store",
    },
  });
