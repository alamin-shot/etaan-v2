import type { ReactNode } from "react";

import type { Cart } from "@/types/api/cart";
import type { ProductCard } from "@/types/api/catalog";

/** The product a card's quick add (D-138) opened the size sheet for, in the card's colour. */
export type QuickAddTarget = Pick<ProductCard, "id" | "slug" | "name"> & {
  colour: string;
};

// `cart` store (STATE.md, L5): a copy of the server's answer only; the server is the truth.
// `count` comes from the small count read until the full cart is loaded (D-280).
export type CartState = {
  cart: Cart | null;
  count: number | null;
  drawerOpen: boolean;
  pendingLineIds: string[];
  quickAdd: QuickAddTarget | null;
};

export type CartActions = {
  setCart: (cart: Cart) => void;
  setCount: (count: number) => void;
  /** Forget the bag (it now belongs to someone else, or was just ordered). */
  resetCart: () => void;
  openDrawer: () => void;
  closeDrawer: () => void;
  setPending: (lineId: string, pending: boolean) => void;
  openQuickAdd: (target: QuickAddTarget) => void;
  closeQuickAdd: () => void;
};

export type CartStore = CartState & CartActions;

export type CartStoreProviderProps = { children: ReactNode };
