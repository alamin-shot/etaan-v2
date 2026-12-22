"use client";

import { useRouter } from "next/navigation";
import { useState } from "react";
import { useShallow } from "zustand/react/shallow";

import { useCartActions } from "@/hooks/cart/use-cart-actions";
import { useCheckoutStore } from "@/hooks/store/use-checkout-store";
import { checkoutProblem } from "@/lib/checkout/checkout-problem";
import {
  selectCheckoutActions,
  selectPlaceStatus,
} from "@/store/checkout/checkout-selectors";
import type { AppError } from "@/types/api/result";
import type { CheckoutMessages } from "@/types/forms/checkout";
import type { PlaceOrderApi } from "@/types/hooks/checkout";

const service = () => import("@/services/checkout/checkout");
// Only a 4xx is a clear "no"; anything else leaves open whether the order exists.
const lost = ({ status }: AppError) => status < 400 || status >= 500;

// "Place order" (§18.8). A double tap is ignored; every try of one attempt sends the same key. When
// the connection is lost, the server is asked whether the order exists before anything is sent
// again, so one checkout can never become two orders.
export function usePlaceOrder(
  checkoutId: string,
  t: CheckoutMessages,
): PlaceOrderApi {
  const router = useRouter();
  const { resetCart } = useCartActions();
  const status = useCheckoutStore(selectPlaceStatus(checkoutId));
  const actions = useCheckoutStore(useShallow(selectCheckoutActions));
  const [code, setCode] = useState<string | null>(null);

  const done = (orderId: string) => {
    actions.setPlaced();
    resetCart();
    router.replace(`/order/${orderId}/success`);
  };
  // True when the question is settled: the order exists, or nobody can tell yet.
  const settled = async () => {
    const now = await (await service()).getCheckoutStatus(checkoutId);
    if (now.ok && now.data.orderId) {
      done(now.data.orderId);
      return true;
    }
    if (now.ok) return false;
    actions.setUnsure();
    setCode("OFFLINE");
    return true;
  };
  const place = async () => {
    const key = actions.beginPlacing(checkoutId);
    if (!key) return;
    setCode(null);
    if (status === "unsure" && (await settled())) return;
    const result = await (await service()).placeOrder(checkoutId, key);
    if (result.ok) return done(result.data.orderId);
    if (lost(result.error)) {
      if (await settled()) return;
      actions.setIdle(true);
      return setCode("NOT_PLACED");
    }
    actions.setIdle();
    setCode(result.error.code);
    // The new prices, or the step that must be done again, come from the server.
    router.refresh();
  };
  return {
    placing: status === "placing" || status === "placed",
    unsure: status === "unsure",
    problem: code ? checkoutProblem(code, t) : null,
    place: () => void place(),
  };
}
