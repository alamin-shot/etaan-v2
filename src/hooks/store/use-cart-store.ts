"use client";

import { useContext } from "react";
import { useStore } from "zustand";

import { CartStoreContext } from "@/store/provider/cart-store-context";
import type { CartStore } from "@/types/store/cart";

// Reads the cart store of the surrounding CartStoreProvider, always through a selector.
export function useCartStore<T>(selector: (state: CartStore) => T) {
  const store = useContext(CartStoreContext);
  if (!store) {
    throw new Error("useCartStore must be used inside <CartStoreProvider>.");
  }
  return useStore(store, selector);
}
