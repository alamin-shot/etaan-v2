"use client";

import { useLoadCart } from "./use-load-cart";
import { useTrackViewCart } from "@/hooks/analytics/use-track-view-cart";
import { useCartStore } from "@/hooks/store/use-cart-store";
import { selectCart } from "@/store/cart/cart-selectors";
import type { CartPageApi } from "@/types/hooks/cart";

// /cart (L6): the page is static; the bag is read fresh once per visit, so prices and stock are
// right even when the drawer loaded it earlier.
export function useCartPage(): CartPageApi {
  const cart = useCartStore(selectCart);
  const { failed, retry } = useLoadCart(true);
  useTrackViewCart(cart);
  return { cart, failed, retry };
}
