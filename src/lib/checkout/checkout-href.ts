import type { CheckoutStep } from "@/types/api/checkout";

// The address of a checkout screen; the id in the URL brings the visitor back after a refresh
// (§18.11). Name, phone and address are never in it (D-075).
export function checkoutHref(step: CheckoutStep, id: string) {
  const href: `/checkout/${CheckoutStep}?cid=${string}` = `/checkout/${step}?cid=${encodeURIComponent(id)}`;
  return href;
}
