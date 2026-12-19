import type { NextConfig } from "next";
import { withBotId } from "botid/next/config";
import { hostnameOf } from "./src/config/hosts";
import { parseServerEnv } from "./src/config/env-schema";
import { adminHeaders } from "./src/config/next/admin-headers";
import { images } from "./src/config/next/images";
import { securityHeaders } from "./src/config/next/security-headers";

// Fails `next dev` / `next build` early on invalid env, incl. MOCK_BACKEND=true in production (§11.7).
const env = parseServerEnv(process.env);

const nextConfig: NextConfig = {
  cacheComponents: true,
  partialPrefetching: true,
  typedRoutes: true,
  poweredByHeader: false,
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
  // One CSP per host: the shop's never reaches the admin host and the other way round.
  async headers() {
    const adminHost = {
      type: "host",
      value: hostnameOf(env.ADMIN_HOST),
    } as const;
    return [
      { source: "/:path*", missing: [adminHost], headers: securityHeaders },
      {
        source: "/:path*",
        has: [adminHost],
        headers: adminHeaders(env.MEDIA_UPLOAD_ORIGIN),
      },
    ];
  },
};

// withBotId adds same-origin rewrites for the invisible BotID check (D-117, D-215).
export default withBotId(nextConfig);
