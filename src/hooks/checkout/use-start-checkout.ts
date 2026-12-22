"use client";

import { useState } from "react";

import { useCheckoutNavigation } from "./use-checkout-navigation";
import { useCartActions } from "@/hooks/cart/use-cart-actions";
import { useCartStore } from "@/hooks/store/use-cart-store";
import { cartBasket } from "@/lib/analytics/to-items";
import { trackEvent } from "@/services/analytics/track-event";
import { getCart } from "@/services/cart/cart";
import { selectCart } from "@/store/cart/cart-selectors";
import type { CartLabels } from "@/types/components/features/cart";
import type { StartCheckoutApi } from "@/types/hooks/checkout";

const service = () => import("@/services/checkout/checkout");

// "Checkout" in the drawer and on /cart (L7): the server holds the items, then the address screen
// opens. If something can't be held, the bag is read again so it shows why.
export function useStartCheckout(labels: CartLabels): StartCheckoutApi {
  const { leaving, goTo } = useCheckoutNavigation();
  const { setCart, closeDrawer } = useCartActions();
  const bag = useCartStore(selectCart);
  const [starting, setStarting] = useState(false);
  const [message, setMessage] = useState("");
  const start = async () => {
    setStarting(true);
    setMessage("");
    const result = await (await service()).startCheckout();
    setStarting(false);
    if (result.ok) {
      trackEvent({ name: "begin_checkout", params: cartBasket(bag) });
      closeDrawer();
      return goTo("address", result.data.id);
    }
    const { code } = result.error;
    setMessage(
      code === "OUT_OF_STOCK"
        ? labels.checkoutStock
        : code === "RATE_LIMITED"
          ? labels.checkoutTooMany
          : code === "ORDERS_PAUSED"
            ? labels.checkoutPaused
            : labels.failed,
    );
    const cart = await getCart();
    if (cart.ok) setCart(cart.data);
  };
  return {
    starting: starting || leaving,
    message,
    start: () => void start(),
  };
}
