// Admin parts whose backend calls are new (plan 24 part 2, plans 25 and 26). Each one shows only when its name is in
// ADMIN_MODULES, so a part goes live with one line in the server's settings (D-312).
export const ADMIN_SWITCHES = [
  "settings",
  "staff",
  "customers",
  "returns",
  "discounts",
  "productDetails",
  "content",
  "reports",
  // Plan 25 (D-319).
  "orderDesk",
  "billing",
  "delivery",
  "purchasing",
  "productTools",
  "media",
  "expenses",
  "notifications",
  "account",
  // Plan 26 (D-322).
  "listTools",
  "workspace",
  "lists",
  "shopMenu",
  "contentTools",
  "arrange",
  "productChanges",
  "roles",
  "tasks",
  "messages",
  "privacy",
  "repeating",
  // Plan 27 (D-336).
  "promoTools",
  "brand",
  "stockTools",
  // Videos in the home page banners (D-344).
  "bannerVideo",
] as const;

// Not a part of "all" until the backend has them: the live site says "all" today (D-337).
export const NOT_IN_ALL = [
  "promoTools",
  "brand",
  "stockTools",
  "bannerVideo",
] as const;
