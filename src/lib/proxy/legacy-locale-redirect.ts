import { NextResponse } from "next/server";
import type { NextRequest } from "next/server";

// Language prefixes the store used before it became English-only (D-238).
const OLD_PREFIX = /^\/(en|bn)(?=\/|$)/;

// The prefix-free path for an old /en or /bn URL, or null when the path has no such prefix.
export function legacyLocaleTarget(pathname: string) {
  if (!OLD_PREFIX.test(pathname)) return null;
  return pathname.replace(OLD_PREFIX, "") || "/";
}

// /en/* and /bn/* → /* with 308 (permanent, method kept), path and query unchanged (D-238).
export function legacyLocaleRedirect(request: NextRequest) {
  const target = legacyLocaleTarget(request.nextUrl.pathname);
  if (target === null) return null;
  const url = request.nextUrl.clone();
  url.pathname = target;
  return NextResponse.redirect(url, 308);
}
