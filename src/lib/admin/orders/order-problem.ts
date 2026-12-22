import type { AdminOrderText } from "@/types/components/pages/admin-order";

// Codes after which the page must show the order as it is now.
const STALE = ["VERSION_CONFLICT", "INVALID_TRANSITION", "ORDER_SHIPPED"];

export const isStaleOrder = (code: string) => STALE.includes(code);

// What staff read when a change was refused.
export function orderProblem(code: string, t: AdminOrderText["errors"]) {
  if (code === "VERSION_CONFLICT") return t.changed;
  if (code === "INVALID_TRANSITION") return t.notPossible;
  if (code === "ORDER_SHIPPED") return t.shipped;
  if (code === "FEE_WOULD_CHANGE") return t.fee;
  if (code === "FORBIDDEN") return t.forbidden;
  return t.failed;
}
