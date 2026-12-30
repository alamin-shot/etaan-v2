import type { NextConfig } from "next";
import { withBotId } from "botid/next/config";
import { parseServerEnv } from "./src/config/env-schema";
import { adminHeaders } from "./src/config/next/admin-headers";
import { images } from "./src/config/next/images";
import {
  cachedForAYear,
  notIndexed,
  securityHeaders,
} from "./src/config/next/security-headers";

// Fails `next dev` / `next build` early on invalid env, incl. MOCK_BACKEND=true in production (§11.7).
const env = parseServerEnv(process.env);

const nextConfig: NextConfig = {
  cacheComponents: true,
  partialPrefetching: true,
  typedRoutes: true,
  poweredByHeader: false,
  // Product photos (3 MB at most) are sent through a Server Function (D-297).
  experimental: { serverActions: { bodySizeLimit: "4mb" } },
  images: images(env.MEDIA_PUBLIC_ORIGIN),
  turbopack: {
    rules: {
      "*.css": { loaders: ["@tailwindcss/turbopack"] },
    },
  },
  // No registration page: an unknown phone or email gets an account at sign-in (D-240).
  async redirects() {
    return [{ source: "/register", destination: "/login", permanent: true }];
  },
  // The shop's headers everywhere; /admin and /admin/* then get the admin CSP, noindex and
  // no-store in their place (the last match wins for the same header, D-269).
  async headers() {
    const admin = adminHeaders(env.MEDIA_UPLOAD_ORIGIN);
    return [
      { source: "/:path*", headers: securityHeaders },
      ...(env.SEARCH_INDEXING === "false"
        ? [{ source: "/:path*", headers: [notIndexed] }]
        : []),
      { source: "/video/:path*", headers: [cachedForAYear] },
      { source: "/admin", headers: admin },
      { source: "/admin/:path*", headers: admin },
    ];
  },
};

// withBotId adds same-origin rewrites for the invisible BotID check (D-117, D-215).
export default withBotId(nextConfig);
