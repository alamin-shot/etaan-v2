import { contentSecurityPolicy } from "./csp";

// Soft launch (SEARCH_INDEXING=false, D-282 Q20): every answer says "do not list me". robots.txt stays
// open on purpose, or crawlers could never read this.
export const notIndexed = { key: "X-Robots-Tag", value: "noindex, nofollow" };

// Files whose name changes when their content does (public/video, D-343).
export const cachedForAYear = {
  key: "Cache-Control",
  value: "public, max-age=31536000, immutable",
};

// Storefront headers, Content-Security-Policy included (D-086, option A).
export const securityHeaders = [
  { key: "Content-Security-Policy", value: contentSecurityPolicy },
  { key: "X-Content-Type-Options", value: "nosniff" },
  { key: "Referrer-Policy", value: "strict-origin-when-cross-origin" },
  { key: "X-Frame-Options", value: "DENY" },
  {
    key: "Strict-Transport-Security",
    value: "max-age=63072000; includeSubDomains; preload",
  },
  {
    key: "Permissions-Policy",
    value: "camera=(), microphone=(), geolocation=(), payment=()",
  },
];
