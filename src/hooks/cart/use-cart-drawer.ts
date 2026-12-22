"use client";

import { useCartActions } from "./use-cart-actions";
import { useLoadCart } from "./use-load-cart";
import { useCartStore } from "@/hooks/store/use-cart-store";
import { selectCart, selectDrawerOpen } from "@/store/cart/cart-selectors";
import type { CartDrawerApi } from "@/types/hooks/cart";

// The bag drawer: loads the cart the first time it opens (an add already brings it along).
export function useCartDrawer(): CartDrawerApi {
  const open = useCartStore(selectDrawerOpen);
  const cart = useCartStore(selectCart);
  const { closeDrawer } = useCartActions();
  const { failed } = useLoadCart(open && !cart);
  return { open, onClose: closeDrawer, cart, failed };
}
