import type { AdminModule, PermissionCode } from "@/types/admin/staff";

// What an own role can be given (plan 26 E), letters as in the role matrix. Never: staff accounts and
// roles, and removing a customer's data; those stay with the Owner (D-322 Q5, Q6).
export const ROLE_GRID: Partial<Record<AdminModule, string>> = {
  overview: "V",
  orders: "VCEXA",
  returns: "VEXA",
  customers: "VCEX",
  billing: "VCX",
  couriers: "VCED",
  promotions: "VCEDXA",
  expenses: "VCEDX",
  reports: "VX",
  products: "VCEDXA",
  categories: "VCED",
  inventory: "VEX",
  purchases: "VCEDX",
  content: "VCED",
  media: "VCED",
  seo: "VCEDX",
  tasks: "VCED",
  settings: "VCED",
  audit: "V",
  bin: "V",
};

/** Single codes, beside the letters of their area. */
export const ROLE_GRID_EXTRAS: readonly PermissionCode[] = [
  "orders.notes",
  "orders.settle",
  "orders.cancel",
  "orders.discount",
  "customers.block",
  "billing.settle",
  "products.cost",
];
