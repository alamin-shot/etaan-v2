"use client";

import { useContext } from "react";
import { useStore } from "zustand";

import { CheckoutStoreContext } from "@/store/provider/checkout-store-context";
import type { CheckoutStore } from "@/types/store/checkout";

// Reads the checkout store of the surrounding CheckoutStoreProvider, always through a selector.
export function useCheckoutStore<T>(selector: (state: CheckoutStore) => T) {
  const store = useContext(CheckoutStoreContext);
  if (!store) {
    throw new Error(
      "useCheckoutStore must be used inside <CheckoutStoreProvider>.",
    );
  }
  return useStore(store, selector);
}
