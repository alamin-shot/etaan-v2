// Storefront Content-Security-Policy, option A (D-086): one static header, so every page stays
// static (no nonces). Domains: GA4 per Google's CSP guide, Meta Pixel per Meta's docs (D-046);
// SSLCommerz form targets verified in Part 4 (bKash/Nagad stay out until verified, D-098).
// BotID loads through same-origin rewrites ('self', D-117). next dev also needs eval and its
// websocket; production never gets them.
const dev = process.env.NODE_ENV === "development";

const GA = "https://www.googletagmanager.com";
const GA_COLLECT = "https://*.google-analytics.com";
const GOOGLE = "https://*.google.com";
const META_SCRIPT = "https://connect.facebook.net";
const META = "https://www.facebook.com";
const SSLCOMMERZ = [
  "https://sandbox.sslcommerz.com",
  "https://securepay.sslcommerz.com",
];

const directives: Record<string, string[]> = {
  "default-src": ["'self'"],
  "script-src": [
    "'self'",
    "'unsafe-inline'",
    ...(dev ? ["'unsafe-eval'"] : []),
    GA,
    META_SCRIPT,
  ],
  "style-src": ["'self'", "'unsafe-inline'"],
  "img-src": ["'self'", "data:", "blob:", GA, GA_COLLECT, META],
  "font-src": ["'self'"],
  "connect-src": [
    "'self'",
    ...(dev ? ["ws:"] : []),
    GA,
    GA_COLLECT,
    GOOGLE,
    META,
  ],
  "object-src": ["'none'"],
  "base-uri": ["'self'"],
  "frame-ancestors": ["'none'"],
  "form-action": ["'self'", ...SSLCOMMERZ],
};

export const contentSecurityPolicy = Object.entries(directives)
  .map(([name, values]) => `${name} ${values.join(" ")}`)
  .join("; ");
