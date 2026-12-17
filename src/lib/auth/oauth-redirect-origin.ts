import "server-only";

import type { NextRequest } from "next/server";

import { env } from "@/config/env";
import { publicEnv } from "@/config/env-public";

// The origin for the OAuth redirect address (D-246): the request's own host only when it is
// SHOP_HOST or this Vercel deployment's own host (exact match, no wildcards); otherwise the site
// URL. A faked Host header can never pick the address.
export function oauthRedirectOrigin(request: NextRequest) {
  const allowed = [env.SHOP_HOST, env.VERCEL_URL, env.VERCEL_BRANCH_URL]
    .filter((host) => host !== undefined)
    .map((host) => host.toLowerCase());
  return allowed.includes(request.nextUrl.host.toLowerCase())
    ? request.nextUrl.origin
    : new URL(publicEnv.NEXT_PUBLIC_SITE_URL).origin;
}
