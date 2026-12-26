import { payoutHref } from "@/lib/admin/billing/billing-href";
import { unfinishedHref } from "@/lib/admin/delivery/delivery-href";
import { orderHref } from "@/lib/admin/orders/orders-href";
import { productEditorHref } from "@/lib/admin/products/editor-values";
import { returnHref } from "@/lib/admin/returns/returns-href";
import { tasksHref } from "@/lib/admin/tasks/tasks-href";
import type { NotificationItem } from "@/types/api/admin/notifications";

// The page where staff deal with it.
export function notificationHref({ kind, targetId }: NotificationItem) {
  switch (kind) {
    case "order":
      return orderHref(targetId);
    case "lowStock":
      return productEditorHref(targetId);
    case "refund":
      return returnHref(targetId);
    case "payout":
      return payoutHref(targetId);
    case "unfinished":
      return unfinishedHref();
    case "task":
      return tasksHref();
  }
}
