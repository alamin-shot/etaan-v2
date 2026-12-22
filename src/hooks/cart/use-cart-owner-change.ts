"use client";

import { useEffect, useRef } from "react";

import { useCartActions } from "./use-cart-actions";
import { useAuthStore } from "@/hooks/store/use-auth-store";
import { getCart } from "@/services/cart/cart";
import { selectAuthStatus } from "@/store/auth/auth-selectors";
import type { AuthStatus } from "@/types/store/auth";

// Another tab signed in or out (§12.10): the bag shown here belongs to someone else now, so it is
// dropped at once and read again. The first check after load changes nothing.
export function useCartOwnerChange() {
  const status = useAuthStore(selectAuthStatus);
  const { resetCart, setCart } = useCartActions();
  const known = useRef<AuthStatus>("unknown");
  useEffect(() => {
    const before = known.current;
    known.current = status;
    if (before === "unknown" || before === status) return;
    resetCart();
    const controller = new AbortController();
    void getCart(controller.signal).then((result) => {
      if (result.ok) setCart(result.data);
    });
    return () => controller.abort();
  }, [status, resetCart, setCart]);
}
