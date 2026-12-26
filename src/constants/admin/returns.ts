// Returns, exchanges and refunds (BACKEND-ADMIN §6).
export const RETURN_KINDS = ["return", "exchange"] as const;
export const RETURN_STATUSES = [
  "open",
  "received",
  "refunding",
  "done",
  "cancelled",
] as const;
export const RETURN_REASONS = [
  "size",
  "damaged",
  "wrong_item",
  "changed_mind",
] as const;
export const REFUND_METHODS = ["bkash", "nagad", "cash"] as const;
export const REFUND_STATUSES = [
  "requested",
  "approved",
  "rejected",
  "paid",
] as const;
export const RETURN_LIMITS = { note: 500, text: 200 } as const;

export const RETURN_STATUS_BADGE = {
  open: "pill-warning",
  received: "pill-warning",
  refunding: "pill-warning",
  done: "pill-success",
  cancelled: "pill-neutral",
} as const;
