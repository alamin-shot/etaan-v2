"use client";

import { useEffect, useState } from "react";

import { useCartActions } from "./use-cart-actions";
import { getCart } from "@/services/cart/cart";
import type { LoadCartApi } from "@/types/hooks/cart";

// Loads the bag from the server while `enabled`; `retry` asks again after a failure.
export function useLoadCart(enabled: boolean): LoadCartApi {
  const { setCart } = useCartActions();
  const [failed, setFailed] = useState(false);
  const [attempt, setAttempt] = useState(0);
  useEffect(() => {
    if (!enabled) return;
    const controller = new AbortController();
    void getCart(controller.signal).then((result) => {
      if (result.ok) setCart(result.data);
      else if (!result.error.isCancelled) setFailed(true);
    });
    return () => controller.abort();
  }, [enabled, attempt, setCart]);
  return {
    failed,
    retry: () => {
      setFailed(false);
      setAttempt((count) => count + 1);
    },
  };
}
