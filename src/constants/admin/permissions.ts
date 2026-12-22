// Permission codes are `module.action` (D-149, Part 7 §7). Letters in the role matrix:
// V view, C create, E edit, D delete, X export, A approve.
export const ADMIN_MODULES = [
  "overview",
  "products",
  "categories",
  "inventory",
  "orders",
  "returns",
  "customers",
  "promotions",
  "content",
  "media",
  "newsletter",
  "settings",
  "staff",
  "audit",
  "reports",
  "seo",
  "analytics",
] as const;

export const ADMIN_ACTIONS = {
  V: "view",
  C: "create",
  E: "edit",
  D: "delete",
  X: "export",
  A: "approve",
} as const;

// Single codes outside the letters. orders.notes: add a note without editing orders (Part 7 §7).
// orders.settle and orders.cancel (after confirmation): Owner and Admin only (D-264, plan 22 §4.8).
export const EXTRA_PERMISSIONS = [
  "orders.notes",
  "orders.settle",
  "orders.cancel",
] as const;
