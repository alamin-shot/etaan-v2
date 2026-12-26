// What staff can do with a thing from any list (plan 26): one call for all kinds (BACKEND-ADMIN §22).
export const ITEM_ACTIONS = ["on", "off", "copy", "delete", "restore"] as const;

// Kind → the permission area that guards it, and which actions it knows. "delete" = into the bin.
export const ITEM_KINDS = {
  products: { area: "products", actions: ["delete"] },
  collections: { area: "categories", actions: ["on", "off", "copy", "delete"] },
  discounts: { area: "promotions", actions: ["on", "off", "copy", "delete"] },
  "flash-sales": { area: "promotions", actions: ["copy", "delete"] },
  suppliers: { area: "purchases", actions: ["on", "off", "delete"] },
  purchases: { area: "purchases", actions: ["copy", "delete"] },
  couriers: { area: "couriers", actions: ["on", "off", "delete"] },
  expenses: { area: "expenses", actions: ["copy", "delete"] },
  pages: { area: "content", actions: ["on", "off", "copy", "delete"] },
  "size-guides": { area: "content", actions: ["copy", "delete"] },
  messages: { area: "settings", actions: ["copy", "delete"] },
  tasks: { area: "tasks", actions: ["delete"] },
  roles: { area: "staff", actions: ["copy", "delete"] },
} as const;

// The same names as a list, in the order of the bin's filter.
export const ITEM_KIND_IDS = [
  "products",
  "collections",
  "discounts",
  "flash-sales",
  "suppliers",
  "purchases",
  "couriers",
  "expenses",
  "pages",
  "size-guides",
  "messages",
  "tasks",
  "roles",
] as const;

// The permission each action needs in that area.
export const ITEM_ACTION_NEEDS = {
  on: "edit",
  off: "edit",
  copy: "create",
  delete: "delete",
  restore: "delete",
} as const;

// "Undo" of an action; a copy is undone by deleting it.
export const ITEM_UNDO = { delete: "restore", on: "off", off: "on" } as const;

export const ITEMS_AT_ONCE = 100;
// How long "Undo" stays on screen; the bin keeps things for 30 days anyway.
export const UNDO_SECONDS = 10;
