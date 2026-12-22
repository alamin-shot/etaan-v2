"use client";

import { useCartActions } from "./use-cart-actions";
import { useCartStore } from "@/hooks/store/use-cart-store";
import { useUiStore } from "@/hooks/store/use-ui-store";
import { lineBasket } from "@/lib/analytics/to-items";
import { trackEvent } from "@/services/analytics/track-event";
import { selectCart, selectPendingLineIds } from "@/store/cart/cart-selectors";
import { selectPushToast } from "@/store/ui/ui-selectors";
import { removeCartItem, updateCartItem } from "@/services/cart/cart";
import type { CartLineApi } from "@/types/hooks/cart";

// One drawer line: quantity and remove. One change at a time per line; the server answers with
// the whole cart. A failure keeps the old line and shows the toast text passed in.
export function useCartLine(lineId: string, failedText: string): CartLineApi {
  const pending = useCartStore(selectPendingLineIds).includes(lineId);
  const cart = useCartStore(selectCart);
  const { setCart, setPending } = useCartActions();
  const pushToast = useUiStore(selectPushToast);
  const run = async (call: () => ReturnType<typeof removeCartItem>) => {
    if (pending) return false;
    setPending(lineId, true);
    const result = await call();
    setPending(lineId, false);
    if (result.ok) setCart(result.data);
    else pushToast(failedText);
    return result.ok;
  };
  const remove = async () => {
    const line = cart?.lines.find((item) => item.lineId === lineId);
    const removed = await run(() => removeCartItem(lineId));
    if (removed && line) {
      trackEvent({ name: "remove_from_cart", params: lineBasket(line) });
    }
  };
  return {
    pending,
    setQty: (qty) => void run(() => updateCartItem(lineId, qty)),
    remove: () => void remove(),
  };
}
