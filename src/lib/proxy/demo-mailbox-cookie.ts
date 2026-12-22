import { NextResponse } from "next/server";

import type { NextRequest } from "next/server";
import {
  DEMO_MAILBOX_COOKIE,
  DEMO_MAILBOX_ID,
} from "@/constants/demo/demo-mailbox";

const NEEDS_MAILBOX = ["/login", "/checkout/", "/account", "/demo/"];

// Demo only (caller checks isDemoEnabled): gives this browser a mailbox id the first time it opens
// sign-in, the account, the checkout or the mailbox page. The id goes on the request too, so the handler sees it at once.
export function demoMailboxCookie(request: NextRequest) {
  const { pathname } = request.nextUrl;
  if (!NEEDS_MAILBOX.some((prefix) => pathname.startsWith(prefix))) {
    return null;
  }
  const current = request.cookies.get(DEMO_MAILBOX_COOKIE)?.value;
  if (current && DEMO_MAILBOX_ID.test(current)) return null;
  const id = crypto.randomUUID();
  request.cookies.set(DEMO_MAILBOX_COOKIE, id);
  const response = NextResponse.next({
    request: { headers: request.headers },
  });
  response.cookies.set(DEMO_MAILBOX_COOKIE, id, {
    httpOnly: true,
    sameSite: "lax",
    secure: request.nextUrl.protocol === "https:",
    path: "/",
    maxAge: 7 * 24 * 60 * 60,
  });
  return response;
}
