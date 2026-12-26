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
  // Plan 25 (D-319).
  "billing",
  "couriers",
  "purchases",
  "expenses",
  // Plan 26 (D-322).
  "bin",
  "tasks",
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
// customers.block: refuse a phone number's orders, Owner and Admin only (D-310 Q8).
// Plan 25: orders.discount: more than 10% off a staff order; billing.settle: book a courier's payout
// (takes the place of orders.settle); products.cost: see and change what a product costs the shop.
export const EXTRA_PERMISSIONS = [
  "orders.notes",
  "orders.settle",
  "orders.cancel",
  "orders.discount",
  "customers.block",
  "billing.settle",
  "products.cost",
] as const;
