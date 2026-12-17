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
  images,
  // The common-password list is read from disk by the auth handlers (D-094); make sure it ships.
  outputFileTracingIncludes: {
    "/api/auth/**": ["./src/lib/security/data/common-passwords.txt"],
  },
  turbopack: {
    rules: {
      "*.css": { loaders: ["@tailwindcss/turbopack"] },
    },
  },
  async headers() {
    return [
      { source: "/:path*", headers: securityHeaders },
      {
        source: "/:path*",
        has: [{ type: "host", value: hostnameOf(env.ADMIN_HOST) }],
        headers: adminHeaders,
      },
    ];
  },
};

// withBotId adds same-origin rewrites for the invisible BotID check (D-117, D-215).
export default withBotId(nextConfig);
