"use client";

import { CartLineView } from "./CartLineView";
import { useCartLine } from "@/hooks/cart/use-cart-line";
import type { CartLineProps } from "@/types/components/features/cart";

// One bag line: the leaf that owns its quantity and remove actions.
export function CartLine(props: CartLineProps) {
  const api = useCartLine(props.line.lineId, props.labels.failed);
  return (
    <CartLineView
      {...props}
      pending={api.pending}
      onQty={api.setQty}
      onRemove={api.remove}
    />
  );
}
