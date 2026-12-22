"use client";

import { useEffect, useRef } from "react";

import { cartBasket } from "@/lib/analytics/to-items";
import { trackEvent } from "@/services/analytics/track-event";
import type { Cart } from "@/types/api/cart";

// "view_cart" once per visit of /cart, as soon as its items are known.
export function useTrackViewCart(cart: Cart | null) {
  const sent = useRef(false);
  useEffect(() => {
    if (sent.current || !cart?.lines.length) return;
    sent.current = true;
    trackEvent({ name: "view_cart", params: cartBasket(cart) });
  }, [cart]);
  useEffect(
    () => () => {
      sent.current = false;
    },
    [],
  );
}
