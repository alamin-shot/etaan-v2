import type { DeliveryRule } from "@/types/pricing/pricing";

// Free from the threshold up (D-048, D-059), else the zone's fee.
export const deliveryFee = (subtotal: number, rule: DeliveryRule) =>
  subtotal >= rule.freeFrom ? 0 : rule.fee;
