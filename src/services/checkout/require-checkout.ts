import "server-only";

import { redirect } from "next/navigation";

import { CHECKOUT_STEPS } from "@/constants/checkout/checkout";
import { checkoutHref } from "@/lib/checkout/checkout-href";
import { getOwn } from "@/services/checkout/get-own";
import {
  checkoutIdSchema,
  checkoutSessionSchema,
} from "@/validations/api/checkout/checkout-schemas";
import type { CheckoutStep } from "@/types/api/checkout";

// The checkout for a screen, or the right place instead: no such checkout → the bag; already
// ordered → the order; an earlier screen unfinished → that screen (plan 22 §4.3).
export async function requireCheckout(step: CheckoutStep, cid: unknown) {
  const id = checkoutIdSchema.safeParse(cid);
  if (!id.success) redirect("/cart");
  const checkout = await getOwn(
    `/checkout/${id.data}`,
    checkoutSessionSchema,
    checkoutHref(step, id.data),
  );
  if (!checkout) redirect("/cart");
  if (checkout.orderId) redirect(`/order/${checkout.orderId}/success`);
  const allowed = CHECKOUT_STEPS.indexOf(checkout.step);
  if (CHECKOUT_STEPS.indexOf(step) > allowed) {
    redirect(checkoutHref(checkout.step, checkout.id));
  }
  return checkout;
}
