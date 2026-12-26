import { DownloadLink } from "@/components/shared/admin";
import { NewLink } from "@/components/shared/admin/NewLink";
import { Button } from "@/components/ui/button";
import { unfinishedHref } from "@/lib/admin/delivery/delivery-href";
import { isModuleOn } from "@/lib/admin/modules/is-module-on";
import { orderQuery } from "@/lib/admin/orders/order-query";
import { orderExportHref, orderNewHref } from "@/lib/admin/orders/orders-href";
import { requireStaff } from "@/lib/admin/require-staff";
import { getDictionary } from "@/lib/i18n/get-dictionary";
import type { OrdersActionsProps } from "@/types/components/pages/admin-orders";

// "Export CSV" of what the filters show, and "New order".
export async function OrdersActions({ searchParams }: OrdersActionsProps) {
  const [staff, t, delivery, params] = await Promise.all([
    requireStaff("/admin/orders"),
    getDictionary("adminOrderDesk"),
    getDictionary("adminDelivery"),
    searchParams,
  ]);
  return (
    <>
      {staff.permissions.includes("orders.export") ? (
        <DownloadLink href={orderExportHref(orderQuery(params))}>
          {t.export}
        </DownloadLink>
      ) : null}
      {isModuleOn("delivery") ? (
        <Button
          href={unfinishedHref()}
          prefetch={false}
          variant="outline"
          size="sm"
        >
          {delivery.unfinished.open}
        </Button>
      ) : null}
      <NewLink href={orderNewHref()} label={t.new} permission="orders.create" />
    </>
  );
}
