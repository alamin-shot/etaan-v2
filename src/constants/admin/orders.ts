// Admin orders (plan 22 §4.7–§4.8).
export const ORDER_TEXT_LIMITS = {
  search: 40,
  note: 500,
  reason: 200,
  tracking: 60,
  url: 300,
} as const;

export const MAX_SETTLE_IDS = 100;

// Delivery status → Badge variant; the words always say it too.
export const DELIVERY_STATUS_BADGE = {
  placed: "pill-warning",
  confirmed: "pill-neutral",
  packed: "pill-neutral",
  shipped: "pill-neutral",
  delivered: "pill-success",
  delivery_failed: "pill-warning",
  returned: "pill-neutral",
  cancelled: "pill-neutral",
} as const;

export const MONEY_STATUS_BADGE = {
  due: "pill-neutral",
  prepaid: "pill-success",
  collected: "pill-warning",
  settled: "pill-success",
  nothing_due: "pill-neutral",
} as const;

// Packing slips in one print: one page of the list. Read in small groups, not all at once.
export const MAX_PRINT_IDS = 50;
export const PRINT_READS_AT_ONCE = 10;

// The A4 pages of an order.
export const ORDER_PRINTS = ["invoice", "packing-slip"] as const;
