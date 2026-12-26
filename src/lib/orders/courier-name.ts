import { COURIER_NAMES } from "@/constants/orders/courier-names";
import type { OrderCourier } from "@/types/api/orders";

const NAMES = new Map<string, string | null>(Object.entries(COURIER_NAMES));

// The backend's name for it, else the one we know, else "Another courier".
export const courierName = (
  { courier, name }: Pick<OrderCourier, "courier" | "name">,
  other: string,
) => name ?? NAMES.get(courier) ?? other;
