"use client";

import { BagLoadFailed } from "./BagLoadFailed";
import { DiscountCode } from "./DiscountCode";
import {
  CartEmpty,
  CartLineList,
  CartSummary,
} from "@/components/features/cart";
import { CartSkeleton } from "@/components/shared/skeleton";
import { useCartPage } from "@/hooks/cart/use-cart-page";
import type { BagContentProps } from "@/types/components/pages/cart";

// The bag: lines on the left, summary beside them from lg. Skeleton of the same shape while loading.
export function BagContent({ labels, codes }: BagContentProps) {
  const { cart, failed, retry } = useCartPage();
  if (!cart && failed) return <BagLoadFailed labels={labels} onRetry={retry} />;
  if (!cart) return <CartSkeleton />;
  if (cart.lines.length === 0) return <CartEmpty labels={labels} />;
  return (
    <div className="grid items-start gap-8 lg:grid-cols-[1fr_20rem]">
      <CartLineList cart={cart} labels={labels} />
      <section
        aria-labelledby="bag-summary"
        className="flex flex-col gap-4 border border-border p-5"
      >
        <h2 id="bag-summary" className="text-lg font-bold">
          {labels.summary}
        </h2>
        <CartSummary cart={cart} labels={labels}>
          {codes ? (
            <DiscountCode
              applied={Boolean(cart.pricing.discount)}
              labels={labels}
            />
          ) : null}
        </CartSummary>
      </section>
    </div>
  );
}
