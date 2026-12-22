import type { NextRequest } from "next/server";

import { matchPath } from "@/lib/routing/match-api-path";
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
  // The CSV file of the products list (plan 17): a real address, so the browser saves it.
  {
    pattern: "/admin/products/export",
    answer: async (request) =>
      (
        await import("@/lib/api-handlers/admin/staff-products")
      ).staffProductExport(request),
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
  if (request.method !== "GET" && request.method !== "HEAD") return null;
  try {
    for (const { pattern, answer } of ADDRESSES) {
      const params = matchPath(pattern, request.nextUrl.pathname);
      if (params) return await answer(request, params);
    }
  } catch (error) {
    // A badly encoded address is simply unknown.
    if (!(error instanceof URIError)) throw error;
  }
  return null;
}
