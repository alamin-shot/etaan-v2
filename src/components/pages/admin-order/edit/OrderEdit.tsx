import { OrderEditButton } from "./OrderEditButton";
import { orderItemsOf } from "@/lib/admin/orders/order-items";
import { staffData } from "@/lib/admin/staff-data";
import { uiText } from "@/lib/admin/ui-text";
import { getDictionary } from "@/lib/i18n/get-dictionary";
import { productOptionsSchema } from "@/validations/api/admin/product-bulk-schemas";
import type { OrderSectionProps } from "@/types/components/pages/admin-order";

// The colour names for "Change items"; the order itself never waits for them.
export async function OrderEdit({
  order,
  t: admin,
  tOrders,
}: OrderSectionProps) {
  const [t, options] = await Promise.all([
    getDictionary("adminOrderDesk"),
    staffData(
      { method: "GET", path: "/admin/products/options" },
      productOptionsSchema,
    ),
  ]);
  const { id, number, version } = order;
  return (
    <OrderEditButton
      order={{ id, number, version }}
      initial={orderItemsOf(order)}
      colours={options.ok ? options.data.colours : []}
      picker={admin.picker}
      t={t}
      tOrders={tOrders}
      ui={uiText(admin)}
    />
  );
}
