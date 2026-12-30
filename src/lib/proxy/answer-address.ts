import type { NextRequest } from "next/server";

import { matchPath } from "@/lib/routing/match-api-path";
import { CSV_ADDRESSES } from "@/lib/proxy/csv-addresses";
import { SEO_ADDRESSES } from "@/lib/proxy/seo-addresses";
import type { ProxyAddress } from "@/types/proxy/address";

// Addresses that are not pages, answered by proxy.ts, so src/app holds no route.ts at all (D-299). Each
// handler is loaded on its first use: normal page views carry none of it.
const ADDRESSES: readonly ProxyAddress[] = [
  // Renews the session before a protected page renders, then goes back to it (D-234).
  {
    pattern: "/session/renew",
    answer: async (request) =>
      (
        await import("@/lib/api-handlers/auth/refresh-redirect")
      ).refreshRedirect(request),
  },
  {
    pattern: "/admin/session/renew",
    answer: async (request) =>
      (
        await import("@/lib/api-handlers/admin/staff-refresh-redirect")
      ).staffRefreshRedirect(request),
  },
  // The same from an open staff page. Not a Server Function: new cookies from one make Next.js load
  // the page again, and a tab from before an update would then reload while someone types (D-334).
  {
    pattern: "/admin/session/renew",
    method: "POST",
    answer: async (request) =>
      (await import("@/lib/api-handlers/admin/staff-refresh")).staffRefresh(
        request,
      ),
  },
  // Google/Facebook sign-in (D-243): a plain link, and where the provider sends the visitor back.
  {
    pattern: "/login/oauth/:provider/start",
    answer: async (request, { provider = "" }) =>
      (await import("@/lib/api-handlers/auth/oauth-start")).oauthStart(
        request,
        provider,
      ),
  },
  {
    pattern: "/login/oauth/:provider/callback",
    answer: async (request, { provider = "" }) =>
      (await import("@/lib/api-handlers/auth/oauth-callback")).oauthCallback(
        request,
        provider,
      ),
  },
  ...CSV_ADDRESSES,
  {
    pattern: "/media/video/:id",
    answer: async (request, { id = "" }) =>
      (await import("@/lib/api-handlers/media-video")).mediaVideo(request, id),
  },
  // Photos uploaded by staff, unless the backend has a public photo host (L1).
  {
    pattern: "/media/:id",
    answer: async (_request, { id = "" }) =>
      (await import("@/lib/api-handlers/media-file")).mediaFile(id),
  },
  ...SEO_ADDRESSES,
];

export async function answerAddress(request: NextRequest) {
  const asked = request.method === "HEAD" ? "GET" : request.method;
  try {
    for (const { pattern, method = "GET", answer } of ADDRESSES) {
      if (method !== asked) continue;
      const params = matchPath(pattern, request.nextUrl.pathname);
      if (params) return await answer(request, params);
    }
  } catch (error) {
    // A badly encoded address is simply unknown.
    if (!(error instanceof URIError)) throw error;
  }
  return null;
}
