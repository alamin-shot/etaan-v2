// Money staff wrote down (plan 25 K, D-319 Q3). The admin never moves money itself.
export const PAYMENT_WAYS = [
  "cash",
  "bkash",
  "nagad",
  "rocket",
  "bank",
  "courier",
] as const;

// What staff can choose; "courier" comes from a payout.
export const STAFF_PAYMENT_WAYS = [
  "bkash",
  "nagad",
  "rocket",
  "bank",
  "cash",
] as const;

export const PAYMENT_DIRECTIONS = ["in", "out"] as const;

// What a courier paid against what it collected.
export const PAYOUT_STATUSES = [
  "matched",
  "short",
  "over",
  "explained",
] as const;

export const PAYOUT_STATUS_BADGE = {
  matched: "pill-success",
  short: "pill-warning",
  over: "pill-warning",
  explained: "pill-neutral",
} as const;

export const BILLING_LIMITS = {
  reference: 60,
  reason: 200,
  note: 200,
  /** Parcels in one payout. */
  parcels: 200,
} as const;

export const PAYMENT_EXPORT_COLUMNS = [
  "at",
  "order",
  "direction",
  "method",
  "amount",
  "reference",
  "by",
  "note",
] as const;
