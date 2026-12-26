// Admin pages (plan 19, D-269): everything lives under /admin on the shop's own domain.
export const ADMIN_ROUTE_PREFIX = "/admin";
export const ADMIN_HOME = "/admin";
export const ADMIN_PUBLIC_PAGES = ["/admin/login", "/admin/login/2fa"] as const;
// Opened from an invitation email, before the person can sign in (part "staff", D-312).
export const ADMIN_INVITE_PAGE = "/admin/invite";
export const ADMIN_PRIVATE_PAGES = [
  "/admin",
  "/admin/403",
  "/admin/orders",
  "/admin/orders/packing-slips",
  "/admin/products",
  "/admin/categories",
  "/admin/stock",
  "/admin/activity",
  "/admin/seo",
] as const;
// Admin pages with an id in the path (D-262, L3): /admin/products/new, /admin/products/{id},
// /admin/categories/new and /admin/categories/{path} (one to three slug segments),
// /admin/seo/pages/{page} (L4), /admin/orders/{id} and its two print pages (L10–L11). Pages of a part
// that can be off stand in config/admin/module-pages.ts.
export const ADMIN_PAGE_PATTERNS = [
  /^\/admin\/orders\/(?!(new|export|invoices|labels|unfinished)$)[a-zA-Z0-9_-]{1,120}(\/(invoice|packing-slip))?$/,
  /^\/admin\/products\/(?!(import|arrange|changes)$)[a-z0-9_-]{1,80}$/,
  /^\/admin\/categories(\/[a-z0-9-]{1,120}){1,3}$/,
  /^\/admin\/seo\/pages\/[a-z0-9-]{1,40}$/,
] as const;
export const ADMIN_STATUS_PAGES = [
  "/admin/403",
  "/admin/page-not-found",
] as const;

// Not a page: renews the staff session, then goes back (D-234, answered by proxy.ts, D-297).
export const ADMIN_RENEW_PATH = "/admin/session/renew";

// Set by proxy.ts on every admin page request: the page's path + query (layouts get no pathname).
export const ADMIN_PATH_HEADER = "x-admin-path";
