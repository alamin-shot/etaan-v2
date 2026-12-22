import type { PermissionCode } from "@/types/admin/staff";
import type { DeliveryStatus } from "@/types/orders/status";

// Who may move an order (plan 22 §4.8, D-264). Cancelling is for order managers only until the
// order is confirmed; after that Owner and Admin.
export function movePermission(
  from: DeliveryStatus,
  to: DeliveryStatus,
): PermissionCode {
  if (to === "confirmed") return "orders.approve";
  if (to === "cancelled" && from !== "placed") return "orders.cancel";
  return "orders.edit";
}
