"use client";

import { useState } from "react";

import { CartStoreContext } from "./cart-store-context";
import { createCartStore } from "@/store/cart/create-cart-store";
import type { CartStoreProviderProps } from "@/types/store/cart";

// Thin provider (§10.7): useState creates the store once per mount (the one hook allowed here).
export function CartStoreProvider({ children }: CartStoreProviderProps) {
  const [store] = useState(createCartStore);
  return (
    <CartStoreContext.Provider value={store}>
      {children}
    </CartStoreContext.Provider>
  );
}
