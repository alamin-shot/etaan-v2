import { Suspense } from "react";

import { NextOrder } from "./NextOrder";
import { EditorTitle } from "@/components/shared/admin/EditorTitle";
import { PrintLink } from "@/components/shared/admin/PrintLink";
import { DeliveryBadge, MoneyBadge } from "@/components/shared/admin/list";
import { Button } from "@/components/ui/button";
import { ORDER_PRINTS } from "@/constants/admin/orders";
import { isModuleOn } from "@/lib/admin/modules/is-module-on";
import {
  orderNewHref,
  orderPrintHref,
  ordersHref,
  ordersPrintHref,
} from "@/lib/admin/orders/orders-href";
import { formatFullTime } from "@/lib/date/format-full-time";
import { getDictionary } from "@/lib/i18n/get-dictionary";
import type { OrderHeaderProps } from "@/types/components/pages/admin-order";

// Back to the list, the order number with both statuses, when it was placed, and the print pages.
export async function OrderHeader({
  order,
  canPrint,
  canCopy,
  t,
}: OrderHeaderProps) {
  const [desk, delivery] = await Promise.all([
    getDictionary("adminOrderDesk"),
    getDictionary("adminDelivery"),
  ]);
  const label = {
    invoice: t.order.printInvoice,
    "packing-slip": t.order.printSlip,
  };
  return (
    <div className="flex flex-wrap items-end justify-between gap-4">
      <EditorTitle
        backHref={ordersHref({})}
        backLabel={t.order.back}
        title={order.number}
      >
        <DeliveryBadge status={order.status.delivery} t={t} />
        <MoneyBadge status={order.status.money} t={t} />
        <time dateTime={order.placedAt} className="text-sm text-fg-muted">
          {formatFullTime(order.placedAt)}
        </time>
      </EditorTitle>
      <div className="flex flex-wrap gap-3">
        {canPrint ? (
          <Suspense>
            <NextOrder order={order} t={t} />
          </Suspense>
        ) : null}
        {canCopy ? (
          <Button
            href={orderNewHref({ copy: order.id })}
            prefetch={false}
            variant="outline"
            size="sm"
          >
            {desk.copy}
          </Button>
        ) : null}
        {canPrint
          ? ORDER_PRINTS.map((kind) => (
              <PrintLink key={kind} href={orderPrintHref(order.id, kind)}>
                {label[kind]}
              </PrintLink>
            ))
          : null}
        {canPrint && isModuleOn("delivery") ? (
          <PrintLink href={ordersPrintHref([order.id], "label")}>
            {delivery.label.one}
          </PrintLink>
        ) : null}
      </div>
    </div>
  );
}
