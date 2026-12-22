import { computeSubtotal } from "@/lib/pricing/compute-subtotal";
import { deliveryFee } from "@/lib/pricing/delivery-fee";
import type {
  DeliveryRule,
  PriceBreakdown,
  PricedLine,
} from "@/types/pricing/pricing";

// Items → delivery fee → total (D-051, D-263: coupons, points and gift cards come after launch).
export function computeBreakdown(
  lines: readonly PricedLine[],
  rule: DeliveryRule | null,
): PriceBreakdown {
  const subtotal = computeSubtotal(lines);
  const delivery = rule ? deliveryFee(subtotal, rule) : null;
  return { subtotal, delivery, total: subtotal + (delivery ?? 0) };
}
