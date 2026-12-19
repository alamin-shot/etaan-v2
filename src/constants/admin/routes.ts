// Admin pages (plan 19, D-269): everything lives under /admin on the shop's own domain.
export const ADMIN_ROUTE_PREFIX = "/admin";
export const ADMIN_HOME = "/admin";
export const ADMIN_PUBLIC_PAGES = ["/admin/login", "/admin/login/2fa"] as const;
export const ADMIN_PRIVATE_PAGES = [
  "/admin",
  "/admin/403",
  "/admin/products",
  "/admin/categories",
] as const;
// Admin pages with an id in the path (D-262, L3): /admin/products/new, /admin/products/{id},
// /admin/categories/new and /admin/categories/{path} (one to three slug segments).
export const ADMIN_PAGE_PATTERNS = [
  /^\/admin\/products\/[a-z0-9_-]{1,80}$/,
  /^\/admin\/categories(\/[a-z0-9-]{1,120}){1,3}$/,
] as const;
export const ADMIN_STATUS_PAGES = [
  "/admin/403",
  "/admin/page-not-found",
] as const;

// The staff BFF. Admin cookies are limited to Path=/admin, so they reach only these handlers and
// the admin pages, never the shop.
export const ADMIN_API_PREFIX = "/admin/api/";

// Set by proxy.ts on every admin page request: the page's path + query (layouts get no pathname).
export const ADMIN_PATH_HEADER = "x-admin-path";
