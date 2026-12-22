// Cart rules (L5, D-280). The server checks them; the UI only mirrors them.
export const CART_LIMITS = {
  perLine: 10,
  flashSalePerLine: 2, // D-119
  lines: 30,
} as const;

export const CART_COOKIE = {
  session: "cart_sid", // httpOnly: the cart's id
  has: "cart_has", // readable flag "this browser has a cart" (D-280); its value is the day it was renewed
  maxAgeSeconds: 30 * 24 * 60 * 60,
} as const;

export const CART_SESSION_HEADER = "x-cart-session";

export const STOCK_STATUSES = ["in_stock", "low", "out"] as const;

// ok = can be bought; the other two stay visible in the bag and block checkout until removed (L6).
export const CART_LINE_STATUSES = ["ok", "sold_out", "unavailable"] as const;
