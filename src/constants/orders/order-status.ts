// Where the parcel is (D-282, plan 22 §4.6). Tracked apart from the money: a cash-on-delivery
// parcel can be delivered before the courier has paid the shop.
export const DELIVERY_STATUSES = [
  "placed",
  "confirmed",
  "packed",
  "shipped",
  "delivered",
  "delivery_failed",
  "returned",
  "cancelled",
] as const;

// Who can carry a parcel (plan 22 §4.8).
export const COURIERS = [
  "pathao",
  "steadfast",
  "redx",
  "paperfly",
  "other",
] as const;

// Where the cash-on-delivery money is.
export const MONEY_STATUSES = [
  "due",
  "collected",
  "settled",
  "nothing_due",
] as const;
