import { HeaderLink } from "@/components/shared/admin";
import { nextToConfirm } from "@/lib/admin/orders/next-to-confirm";
import { orderHref } from "@/lib/admin/orders/orders-href";
import { staffData } from "@/lib/admin/staff-data";
import { fill } from "@/lib/text/fill";
import { adminOrderListSchema } from "@/validations/api/admin/order-schemas";
import type { OrderStepsProps } from "@/types/components/pages/admin-order";

// Straight to the next order that waits to be confirmed; nothing when none does.
export async function NextOrder({ order, t }: OrderStepsProps) {
  const result = await staffData(
    { method: "GET", path: "/admin/orders", query: { status: "placed" } },
    adminOrderListSchema,
  );
  const next = result.ok ? nextToConfirm(result.data.items, order) : null;
  if (!result.ok || !next) return null;
  const count = result.data.total - Number(order.status.delivery === "placed");
  return (
    <HeaderLink href={orderHref(next.id)}>
      {fill(t.order.nextToConfirm, { count })}
    </HeaderLink>
  );
}
