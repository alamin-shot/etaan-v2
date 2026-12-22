"use client";

import { Button } from "@/components/ui/button";
import { useStartCheckout } from "@/hooks/checkout/use-start-checkout";
import type { CheckoutButtonProps } from "@/types/components/features/cart";

// "Checkout" (L7): the server holds the items and answers with the checkout's address; then the
// address screen opens. The message line says why it is closed or what went wrong.
export function CheckoutButton({ labels, blocked }: CheckoutButtonProps) {
  const { starting, message, start } = useStartCheckout(labels);
  const text = blocked ? labels.removeBlocked : message;
  return (
    <>
      <Button
        fullWidth
        disabled={blocked}
        loading={starting}
        loadingLabel={labels.checkoutStarting}
        onClick={start}
      >
        {labels.checkout}
      </Button>
      <p role="status" className="text-sm text-danger empty:hidden">
        {text}
      </p>
    </>
  );
}
