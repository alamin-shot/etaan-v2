// Every storefront route after /<locale> (Part 1 §3 route map, D-070, D-080, D-140). A path that
// matches none of these gets a real 404 from proxy.ts (D-181). Keep this list in step with src/app.
// ":x" = one segment, "*" = one or more segments, "(a|b)" = one of the listed segments.
export const STOREFRONT_ROUTE_PATTERNS = [
  "",
  "c/*",
  "p/:slug",
  "search",
  "cart",
  "checkout/(address|delivery|payment|review)",
  "order/:orderId/(success|track)",
  "account",
  "account/*",
  "login",
  "register",
  "otp",
  "forgot-password",
  "reset-password",
  "verify-email",
  "gift-cards",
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
] as const;

// Root files and handlers outside /<locale> that must never be treated as unknown pages.
export const ROOT_PATHS = [
  "robots.txt",
  "sitemap.xml",
  "sitemaps",
  "llms.txt",
  "icon.svg",
  "api",
  // Generated placeholder images in public/mock (D-213); goes away with the mocks.
  "mock",
  // BotID client script and challenge, rewritten to Vercel by withBotId (D-215).
  "149e9513-01fa-4fb0-aad4-566afd725d1b",
] as const;
