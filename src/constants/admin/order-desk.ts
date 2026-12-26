// Orders taken and followed up by staff (plan 25 J, D-319).
export const ORDER_SOURCES = [
  "web",
  "phone",
  "facebook",
  "instagram",
  "whatsapp",
  "walk_in",
] as const;

export const STAFF_SOURCES = [
  "phone",
  "facebook",
  "instagram",
  "whatsapp",
  "walk_in",
] as const;

export const ORDER_TAGS = ["gift", "urgent", "vip", "exchange"] as const;

export const CALL_RESULTS = [
  "confirmed",
  "no_answer",
  "later",
  "wrong_number",
] as const;

// Order totals the list can be filtered by, in Taka.
export const ORDER_AMOUNTS = [
  "under-1000",
  "1000-3000",
  "3000-5000",
  "over-5000",
] as const;

export const STAFF_DISCOUNT_KINDS = ["none", "percent", "amount"] as const;

export const ORDER_DESK_LIMITS = {
  lines: 50,
  perLine: 100,
  reason: 200,
  note: 500,
  /** Percent off without the permission orders.discount (D-319 Q2). */
  percent: 10,
  bulk: 50,
  tags: 20,
  exportRows: 5000,
} as const;

export const ORDER_EXPORT_COLUMNS = [
  "number",
  "placedAt",
  "source",
  "delivery",
  "money",
  "name",
  "phone",
  "district",
  "area",
  "street",
  "note",
  "items",
  "subtotal",
  "discount",
  "deliveryFee",
  "total",
  "toCollect",
  "courier",
  "trackingNumber",
] as const;

// What the tab keeps of an unfinished new order: items, source and discount, never a person.
export const ORDER_DRAFT_KEY = "etaan-admin-order-draft";
export const ORDER_DRAFT_VERSION = 1;

// Saved views of the orders list, in this browser.
export const ORDER_VIEWS_KEY = "etaan-admin-order-views";
export const ORDER_VIEWS_VERSION = 1;
