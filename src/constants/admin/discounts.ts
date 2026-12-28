// Discount codes and flash sales (BACKEND-ADMIN §§7–8).
export const DISCOUNT_KINDS = ["percent", "amount", "free_delivery"] as const;
// What a code works on (plan 27).
export const DISCOUNT_SCOPES = ["all", "products", "categories"] as const;
export const DISCOUNT_STATUSES = [
  "active",
  "scheduled",
  "ended",
  "off",
] as const;
export const FLASH_STATUSES = ["scheduled", "active", "ended"] as const;
export const DISCOUNT_CODE = /^[A-Z0-9]{3,20}$/;
export const DISCOUNT_LIMITS = {
  percentMax: 90,
  uses: 1_000_000,
  title: 80,
  items: 200,
  perCustomer: 20,
  perCustomerDefault: 2,
} as const;

export const DISCOUNT_BADGE = {
  active: "pill-success",
  scheduled: "pill-warning",
  ended: "pill-neutral",
  off: "pill-neutral",
} as const;
