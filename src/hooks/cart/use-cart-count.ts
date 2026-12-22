"use client";

import { useEffect } from "react";

import { useCartActions } from "./use-cart-actions";
import { useCartStore } from "@/hooks/store/use-cart-store";
import { selectCartCount } from "@/store/cart/cart-selectors";
import { CART_COOKIE } from "@/constants/cart/cart";
import { getCartCount } from "@/services/cart/cart";
import type { CartCountApi } from "@/types/hooks/cart";

const hasCart = () =>
  document.cookie.split("; ").some((c) => c.startsWith(`${CART_COOKIE.has}=`));

// Header count (D-280): pages stay cached, so the count is read in the browser after load, and
// only when the `cart_has` flag says a cart exists (no request for first-time visitors).
export function useCartCount(): CartCountApi {
  const count = useCartStore(selectCartCount);
  const { setCount, openDrawer } = useCartActions();
  const unknown = count === null;
  useEffect(() => {
    if (!unknown || !hasCart()) return;
    const controller = new AbortController();
    getCartCount(controller.signal).then((result) => {
      if (result.ok) setCount(result.data.count);
    });
    return () => controller.abort();
  }, [unknown, setCount]);
  return { count, openDrawer };
}
