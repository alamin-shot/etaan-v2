import type { RoleExtras } from "@/types/admin/staff";

// Single codes outside the letters: Support adds order notes without editing orders; settling, and
// cancelling a confirmed order, are for Owner and Admin (plan 22 §4.8), and so are cost, payouts and
// discounts above 10% (D-319).
export const ROLE_EXTRAS: RoleExtras = {
  admin: [
    "orders.notes",
    "orders.settle",
    "orders.cancel",
    "orders.discount",
    "customers.block",
    "billing.settle",
    "products.cost",
  ],
  orderManager: ["orders.notes"],
  support: ["orders.notes"],
};
