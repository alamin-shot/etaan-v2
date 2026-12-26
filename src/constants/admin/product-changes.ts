// Changing many products at once (plan 26 D, BACKEND-ADMIN §28).
export const CHANGE_KINDS = [
  "price",
  "sale",
  "endSale",
  "season",
  "lowStock",
  "collection",
] as const;
export const CHANGE_DIRECTIONS = ["up", "down"] as const;
export const CHANGE_UNITS = ["percent", "amount"] as const;
export const CHANGE_LIMITS = {
  /** Percent. */
  up: 300,
  down: 90,
  /** Poisha: ৳1,00,000. */
  amount: 10_000_000,
  reason: 200,
} as const;
