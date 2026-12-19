// Admin Content-Security-Policy (D-147, plan 16 §7): our own origin only, no third parties.
// BotID loads through same-origin rewrites ('self', D-117). next dev also needs eval and its
// websocket; production never gets them.
const dev = process.env.NODE_ENV === "development";

const directives = (uploadOrigin?: string): Record<string, string[]> => ({
  "default-src": ["'self'"],
  "script-src": [
    "'self'",
    "'unsafe-inline'",
    ...(dev ? ["'unsafe-eval'"] : []),
  ],
  "style-src": ["'self'", "'unsafe-inline'"],
  "img-src": ["'self'", "data:", "blob:"],
  "font-src": ["'self'"],
  // The real backend's photo storage takes uploads straight from the browser (L1, D-264).
  "connect-src": [
    "'self'",
    ...(uploadOrigin ? [uploadOrigin] : []),
    ...(dev ? ["ws:"] : []),
  ],
  "object-src": ["'none'"],
  "base-uri": ["'self'"],
  "frame-ancestors": ["'none'"],
  "form-action": ["'self'"],
});

export const adminContentSecurityPolicy = (uploadOrigin?: string) =>
  Object.entries(directives(uploadOrigin))
    .map(([name, values]) => `${name} ${values.join(" ")}`)
    .join("; ");
