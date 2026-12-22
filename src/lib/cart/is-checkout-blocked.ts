import type { Cart } from "@/types/api/cart";

// Sold-out and unpublished lines must be removed before checkout (L6).
export const isCheckoutBlocked = (cart: Cart) =>
  cart.lines.some((line) => line.status !== "ok");
