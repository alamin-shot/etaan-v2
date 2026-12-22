// The three checkout screens in order (D-282 Q2); each one is in the URL (§13.1).
export const CHECKOUT_STEPS = ["address", "payment", "review"] as const;

// Payment methods the shop can take now (D-282 Q6). Online methods join after launch.
export const PAYMENT_METHODS = ["cod"] as const;

export const CHECKOUT_STATUSES = ["open", "placed"] as const;

export const IDEMPOTENCY_HEADER = "Idempotency-Key";

export const ADDRESS_LIMITS = {
  area: 100,
  street: 200,
  note: 200,
} as const;
