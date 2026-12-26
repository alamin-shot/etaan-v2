import { OrderNewForm } from "./OrderNewForm";
import { orderNewStart } from "@/lib/admin/orders/order-new-start";
import { requirePermission } from "@/lib/admin/require-permission";
import { staffData } from "@/lib/admin/staff-data";
import { uiText } from "@/lib/admin/ui-text";
import { getDictionary } from "@/lib/i18n/get-dictionary";
import { productOptionsSchema } from "@/validations/api/admin/product-bulk-schemas";
import type { OrderNewViewProps } from "@/types/components/pages/admin-order-desk";

// The empty form, or one that starts from an order (?copy=) or a customer (?customer=).
export async function OrderNewData({ searchParams }: OrderNewViewProps) {
  const [staff, admin, t, tOrders, tCheckout, options, start] =
    await Promise.all([
      requirePermission("orders.create", "/admin/orders/new"),
      getDictionary("admin"),
      getDictionary("adminOrderDesk"),
      getDictionary("orders"),
      getDictionary("checkout"),
      staffData(
        { method: "GET", path: "/admin/products/options" },
        productOptionsSchema,
      ),
      searchParams.then(orderNewStart),
    ]);
  return (
    <OrderNewForm
      {...start}
      canConfirm={staff.permissions.includes("orders.approve")}
      colours={options.ok ? options.data.colours : []}
      picker={admin.picker}
      rules={{ desk: t.errors, checkout: tCheckout }}
      t={t}
      tOrders={tOrders}
      ui={uiText(admin)}
    />
  );
}
