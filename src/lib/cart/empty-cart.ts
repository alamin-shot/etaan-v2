import type { Cart } from "@/types/api/cart";

const zero = { amount: 0, currency: "BDT" as const };

// The cart of a visitor who has none yet (L5).
export const emptyCart = (): Cart => ({
  id: "",
  lines: [],
  pricing: { subtotal: zero, total: zero },
  warnings: [],
});
