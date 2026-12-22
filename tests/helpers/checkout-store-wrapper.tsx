import type { ReactNode } from "react";

import { createCartStore } from "@/store/cart/create-cart-store";
import { createCheckoutStore } from "@/store/checkout/create-checkout-store";
import { CartStoreContext } from "@/store/provider/cart-store-context";
import { CheckoutStoreContext } from "@/store/provider/checkout-store-context";

// Test cart and checkout stores plus a wrapper that provides them to renderHook.
export function checkoutStoreWrapper() {
  const cart = createCartStore();
  const checkout = createCheckoutStore();
  const wrapper = ({ children }: { children: ReactNode }) => (
    <CartStoreContext.Provider value={cart}>
      <CheckoutStoreContext.Provider value={checkout}>
        {children}
      </CheckoutStoreContext.Provider>
    </CartStoreContext.Provider>
  );
  return { cart, checkout, wrapper };
}
