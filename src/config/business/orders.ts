// Order rules (D-049, D-282). The backend enforces them; the mock reads them from here.
export const ORDER_RULES = {
  /** Cash on delivery up to ৳20,000, in poisha. */
  codMaxAmount: 2_000_000,
  codOrdersPerPhonePerDay: 3,
  ordersPerAccountPerDay: 10,
  /** How long items are held at checkout, in minutes. */
  guestHoldMinutes: 5,
  maxHoldMinutes: 15,
} as const;
