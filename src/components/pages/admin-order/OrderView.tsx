import { notFound } from "next/navigation";

import { OrderMain } from "./sections/OrderMain";
import { OrderSide } from "./sections/OrderSide";
import { CustomerWarning } from "./sections/CustomerWarning";
import { OrderHeader } from "./sections/OrderHeader";
import { OrderSteps } from "./sections/OrderSteps";
import { isModuleOn } from "@/lib/admin/modules/is-module-on";
import { orderHref } from "@/lib/admin/orders/orders-href";
import { requirePermission } from "@/lib/admin/require-permission";
import { staffData } from "@/lib/admin/staff-data";
import { getDictionary } from "@/lib/i18n/get-dictionary";
import { adminOrderSchema } from "@/validations/api/admin/order-schemas";
import type { PermissionCode } from "@/types/admin/staff";
import type { OrderViewProps } from "@/types/components/pages/admin-order";

// /admin/orders/{id} (plan 22 §4.7–§4.8). The permission check and the data load side by side (the
// backend checks the token itself); a refusal wins.
export async function OrderView({ params }: OrderViewProps) {
  const { id } = await params;
  const [staff, t, tOrders, tCheckout, result] = await Promise.all([
    requirePermission("orders.view", orderHref(id)),
    getDictionary("admin"),
    getDictionary("orders"),
    getDictionary("checkout"),
    staffData({ method: "GET", path: `/admin/orders/${id}` }, adminOrderSchema),
  ]);
  if (!result.ok && result.error.status === 404) notFound();
  if (!result.ok) throw new Error(`Order failed: ${result.error.code}`);
  const order = result.data;
  const can = (code: PermissionCode) => staff.permissions.includes(code);
  const area = { order, can, t, tOrders, tCheckout };
  return (
    <div className="flex flex-col gap-6">
      <OrderHeader
        order={order}
        canPrint={can("orders.edit")}
        canCopy={isModuleOn("orderDesk") && can("orders.create")}
        t={t}
      />
      {order.customer ? (
        <CustomerWarning
          customer={order.customer}
          canOpen={isModuleOn("customers") && can("customers.view")}
        />
      ) : null}
      <OrderSteps order={order} t={t} />
      <div className="grid grid-cols-1 items-start gap-6 xl:grid-cols-3">
        <OrderSide {...area} />
        <OrderMain {...area} />
      </div>
    </div>
  );
}
