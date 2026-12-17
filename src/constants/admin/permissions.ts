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

// Support may add order notes without editing orders (Part 7 §7 notes).
export const EXTRA_PERMISSIONS = ["orders.notes"] as const;
