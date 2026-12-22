"use client";

import { useRouter } from "next/navigation";
import { useTransition } from "react";

import { checkoutHref } from "@/lib/checkout/checkout-href";
import type { CheckoutNavigation } from "@/types/hooks/checkout";

// Opens a checkout screen; `leaving` keeps the pressed button busy until it is there.
export function useCheckoutNavigation(): CheckoutNavigation {
  const router = useRouter();
  const [leaving, startLeaving] = useTransition();
  return {
    leaving,
    goTo: (step, id) => startLeaving(() => router.push(checkoutHref(step, id))),
  };
}
