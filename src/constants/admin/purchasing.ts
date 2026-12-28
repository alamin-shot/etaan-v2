export const PURCHASE_STATUSES = ["draft", "received", "cancelled"] as const;

export const PURCHASE_STATUS_BADGE = {
  draft: "pill-warning",
  received: "pill-success",
  cancelled: "pill-neutral",
} as const;

// Why the stock changed (BACKEND-ADMIN §16).
export const STOCK_REASONS = [
  "order",
  "cancelled",
  "return",
  "purchase",
  "count",
  "correction",
  "import",
  // Plan 27: added or removed by hand, with a reason.
  "damaged",
  "lost",
  "gift",
  "found",
  "other",
] as const;

export const ADJUST_REASONS = [
  "damaged",
  "lost",
  "gift",
  "found",
  "other",
] as const;
export const ADJUST_DIRECTIONS = ["remove", "add"] as const;

export const PURCHASE_LIMITS = {
  lines: 200,
  pieces: 10_000,
  note: 500,
  name: 100,
  phone: 25,
  address: 300,
} as const;
