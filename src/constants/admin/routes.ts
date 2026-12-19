// Admin host pages (A1, plan 16 §2), as staff see them (proxy.ts adds the /admin prefix).
export const ADMIN_PUBLIC_PAGES = ["/login", "/login/2fa"] as const;
export const ADMIN_PRIVATE_PAGES = [
  "/",
  "/403",
  "/products",
  "/categories",
] as const;
// Admin pages with an id in the path (D-262, L3): /products/new, /products/{id},
// /categories/new and /categories/{path} (one to three slug segments).
export const ADMIN_PAGE_PATTERNS = [
  /^\/products\/[a-z0-9_-]{1,80}$/,
  /^\/categories(\/[a-z0-9-]{1,120}){1,3}$/,
] as const;
export const ADMIN_STATUS_PAGES = ["/403", "/page-not-found"] as const;

export const ADMIN_API_PREFIX = "/api/admin/";
export const ADMIN_ROUTE_PREFIX = "/admin";

// Same-origin BotID script paths added by withBotId (next.config.ts); passed through untouched.
export const BOTID_PATH_PREFIX = "/149e9513-01fa-4fb0-aad4-566afd725d1b/";

// Set by proxy.ts on every admin page request: the staff URL (path + query).
export const ADMIN_PATH_HEADER = "x-admin-path";
