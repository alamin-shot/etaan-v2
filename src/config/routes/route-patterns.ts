// Every storefront route (Part 1 §3 route map, D-070, D-080, D-140; no language prefix, D-238). A path that
// matches none of these gets a real 404 from proxy.ts (D-181). Keep this list in step with src/app.
// ":x" = one segment, "*" = one or more segments, "(a|b)" = one of the listed segments.
export const STOREFRONT_ROUTE_PATTERNS = [
  "",
  "c/*",
  "p/:slug",
  "collections/:id",
  "search",
  "cart",
  "checkout/(address|payment|review)",
  "order/:orderId/success",
  "track",
  "account",
  "account/*",
  "login",
  "forbidden",
  "faq",
  "size-guide",
  "shipping",
  "returns-policy",
  "privacy",
  "terms",
  "about",
  "contact",
  "dev/*",
  "demo/mailbox",
  "demo/oauth/(google|facebook)",
] as const;

// Files that must never be treated as unknown pages. robots.txt, the sitemaps and llms.txt are
// answered before this list is asked (lib/proxy/seo-addresses.ts).
export const ROOT_PATHS = [
  "icon.png",
  // The logo, black and white (D-338).
  "brand",
  // The home hero's video (D-343).
  "video",
  // Generated placeholder images in public/mock (D-213); goes away with the mocks.
  "mock",
  // BotID client script and challenge, rewritten to Vercel by withBotId (D-215).
  "149e9513-01fa-4fb0-aad4-566afd725d1b",
] as const;
