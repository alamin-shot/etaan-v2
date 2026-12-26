import "server-only";

import { orderTags } from "@/lib/admin/lists/fixed-choices";
import { isModuleOn } from "@/lib/admin/modules/is-module-on";
import { courierOptions } from "@/lib/admin/orders/courier-options";
import { quickAdd } from "@/lib/admin/quick-add/quick-add-setup";
import { uiText } from "@/lib/admin/ui-text";
import type { OrdersTableProps } from "@/types/components/pages/admin-orders";
import type { AdminMessages } from "@/types/forms/admin";
import type { OrderDeskText } from "@/types/forms/admin-order-desk";

// What the order desk's filters and bulk steps offer; null while it is off.
export async function orderDeskChoices(
  admin: AdminMessages,
  t: OrderDeskText,
): Promise<OrdersTableProps["desk"]> {
  if (!isModuleOn("orderDesk")) return null;
  const [couriers, addCourier, tags] = await Promise.all([
    courierOptions(admin),
    quickAdd("courier"),
    orderTags(t),
  ]);
  return { t, couriers, addCourier, tags, ui: uiText(admin) };
}
