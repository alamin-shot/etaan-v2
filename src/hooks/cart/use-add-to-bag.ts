"use client";

import { useState } from "react";

import { useCartActions } from "./use-cart-actions";
import { lineBasket } from "@/lib/analytics/to-items";
import { trackEvent } from "@/services/analytics/track-event";
import { addCartItem, getCart } from "@/services/cart/cart";
import type { AddToBagApi } from "@/types/hooks/cart";

// Adds one of a SKU (product page and quick add, L5). The server checks stock and limits and
// returns the whole cart; on success the drawer opens unless `openDrawer` is false.
export function useAddToBag(openDrawerOnAdd = true): AddToBagApi {
  const { setCart, openDrawer } = useCartActions();
  const [adding, setAdding] = useState(false);
  const [errorCode, setErrorCode] = useState<string | null>(null);
  const [limit, setLimit] = useState<number | null>(null);
  const add = async (skuId: string) => {
    if (adding) return null;
    setAdding(true);
    setErrorCode(null);
    const result = await addCartItem({ skuId, qty: 1 });
    setAdding(false);
    if (!result.ok) {
      setErrorCode(result.error.code);
      if (result.error.code === "QTY_LIMIT") {
        // The line is already at its limit: load the bag to say how many is the most.
        const cart = await getCart();
        if (cart.ok) {
          setCart(cart.data);
          setLimit(
            cart.data.lines.find((l) => l.skuId === skuId)?.maxQty ?? null,
          );
        }
      }
      return null;
    }
    setCart(result.data);
    if (openDrawerOnAdd) openDrawer();
    const line = result.data.lines.find((item) => item.skuId === skuId);
    if (line) trackEvent({ name: "add_to_cart", params: lineBasket(line, 1) });
    return line ?? null;
  };
  return { adding, errorCode, limit, add };
}
