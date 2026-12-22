import type { RoleExtras, RoleMatrix } from "@/types/admin/staff";

// Part 7 §7 plus §18.3 (SEO, analytics): letters V C E D X A per module; a missing module = no
// access. Owner gets every code (D-231). SEO is one module here (the union of the §18.3 rows); A5
// splits it into sub-codes (robots and site-wide noindex: Owner-only edit, D-232). Server-checked
// only (D-149).
export const ROLE_MATRIX: RoleMatrix = {
  owner: "all",
  admin: {
    overview: "V",
    products: "VCEDX",
    categories: "VCED",
    inventory: "VEX",
    orders: "VEXA",
    returns: "VEA",
    customers: "VE",
    promotions: "VCEDA",
    content: "VCED",
    media: "VCED",
    newsletter: "V",
    settings: "VE",
    audit: "V",
    reports: "VX",
    seo: "VCEDX",
    analytics: "VX",
  },
  catalogManager: {
    overview: "V",
    products: "VCEDX",
    categories: "VCED",
    inventory: "VE",
    orders: "V",
    promotions: "V",
    content: "V",
    media: "VCED",
    reports: "V",
    seo: "VE",
    analytics: "V",
  },
  orderManager: {
    overview: "V",
    products: "V",
    inventory: "VE",
    orders: "VEA",
    returns: "VEA",
    customers: "V",
    reports: "VX",
    analytics: "V",
  },
  support: {
    overview: "V",
    products: "V",
    inventory: "V",
    orders: "V",
    returns: "VE",
    customers: "VE",
  },
  contentEditor: {
    overview: "V",
    products: "V",
    categories: "VE",
    content: "VCED",
    media: "VCED",
    newsletter: "V",
    seo: "VCED",
    analytics: "V",
  },
  viewer: {
    overview: "V",
    products: "V",
    categories: "V",
    inventory: "V",
    orders: "V",
    returns: "V",
    promotions: "V",
    content: "V",
    media: "V",
    reports: "V",
    seo: "V",
    analytics: "V",
  },
};

// Single codes outside the letters: Support adds order notes without editing orders; settling, and
// cancelling a confirmed order, are for Owner and Admin (plan 22 §4.8).
export const ROLE_EXTRAS: RoleExtras = {
  admin: ["orders.notes", "orders.settle", "orders.cancel"],
  orderManager: ["orders.notes"],
  support: ["orders.notes"],
};
