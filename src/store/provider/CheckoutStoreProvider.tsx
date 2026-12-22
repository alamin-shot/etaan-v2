"use client";

import { useState } from "react";

import { CheckoutStoreContext } from "./checkout-store-context";
import { createCheckoutStore } from "@/store/checkout/create-checkout-store";
import type { CheckoutStoreProviderProps } from "@/types/store/checkout";

// Thin provider (§10.7): useState creates the store once per mount (the one hook allowed here).
export function CheckoutStoreProvider({
  children,
}: CheckoutStoreProviderProps) {
  const [store] = useState(createCheckoutStore);
  return (
    <CheckoutStoreContext.Provider value={store}>
      {children}
    </CheckoutStoreContext.Provider>
  );
}
