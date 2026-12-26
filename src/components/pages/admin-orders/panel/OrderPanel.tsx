import { OrderLines, OrderTotals } from "@/components/features/orders";
import { OrderPerson } from "@/components/shared/admin/contact";
import { DeliveryBadge, MoneyBadge } from "@/components/shared/admin/list";
import { OrderActions } from "@/components/shared/admin/orders/actions/OrderActions";
import { OrderMessages } from "@/components/shared/admin/orders/OrderMessages";
import { Button } from "@/components/ui/button";
import { courierOptions } from "@/lib/admin/orders/courier-options";
import { orderHref } from "@/lib/admin/orders/orders-href";
import { quickAdd } from "@/lib/admin/quick-add/quick-add-setup";
import { requireStaff } from "@/lib/admin/require-staff";
import { staffData } from "@/lib/admin/staff-data";
import { formatFullTime } from "@/lib/date/format-full-time";
import { getDictionary } from "@/lib/i18n/get-dictionary";
import { adminOrderSchema } from "@/validations/api/admin/order-schemas";
import type { PanelContentProps } from "@/types/components/shared/admin-side-panel";

// An order beside the list: its next step, who gets it, what is in it.
export async function OrderPanel({ id, admin, t }: PanelContentProps) {
  const [staff, tOrders, result] = await Promise.all([
    requireStaff(orderHref(id)),
    getDictionary("orders"),
    staffData({ method: "GET", path: `/admin/orders/${id}` }, adminOrderSchema),
  ]);
  if (!result.ok) return <p role="alert">{t.failed}</p>;
  const { number, version, status, address, ...order } = result.data;
  const canEdit = staff.permissions.includes("orders.edit");
  return (
    <>
      <div className="flex flex-wrap items-center gap-2 text-sm">
        <span className="me-auto text-lg font-semibold">{number}</span>
        <DeliveryBadge status={status.delivery} t={admin} />
        <MoneyBadge status={status.money} t={admin} />
        <span className="w-full text-fg-muted">
          {formatFullTime(order.placedAt)}
        </span>
      </div>
      {/* The panel has its own space; the buttons bring theirs for a card. */}
      <div className="-m-5">
        <OrderActions
          key={version}
          order={{ id, number, version, status }}
          couriers={canEdit ? await courierOptions(admin) : []}
          addCourier={canEdit ? await quickAdd("courier") : null}
          t={admin}
        />
      </div>
      <OrderPerson address={address} t={admin.contactButtons} />
      {address.phone ? (
        <OrderMessages order={result.data} admin={admin} />
      ) : null}
      <OrderLines lines={order.lines} t={tOrders} />
      <OrderTotals pricing={order.pricing} t={tOrders} />
      <Button href={orderHref(id)} prefetch={false} variant="outline">
        {t.full}
      </Button>
    </>
  );
}
