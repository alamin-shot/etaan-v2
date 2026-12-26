import { OrderNumberLink } from "./OrderNumberLink";
import { OrderTags } from "./OrderTags";
import { DeliveryBadge } from "@/components/shared/admin/list/DeliveryBadge";
import { MoneyBadge } from "@/components/shared/admin/list/MoneyBadge";
import { ShortTime } from "@/components/shared/admin/ShortTime";
import type { AdminColumn } from "@/types/components/shared/admin-list";
import type { OrderTableRow } from "@/types/components/pages/admin-orders";
import type { AdminMessages } from "@/types/forms/admin";

// Columns of the orders table (plan 22 §4.7). The number opens the order.
export function orderColumns(t: AdminMessages): AdminColumn<OrderTableRow>[] {
  const header = t.orders.columns;
  return [
    {
      id: "number",
      header: header.number,
      cell: (row) => (
        <div className="flex flex-col items-start gap-1">
          <OrderNumberLink row={row} />
          <OrderTags tags={row.tagTexts} />
        </div>
      ),
    },
    {
      id: "placed",
      header: header.placed,
      cell: (row) => (
        <div className="flex flex-col text-fg-muted">
          <ShortTime time={row.placed} />
          <span className="text-xs">{row.sourceText}</span>
        </div>
      ),
    },
    {
      id: "customer",
      header: header.customer,
      cell: (row) => (
        <div className="flex min-w-32 flex-col">
          <span>{row.customer.name}</span>
          <span className="text-xs text-fg-muted">{row.phoneText}</span>
        </div>
      ),
    },
    {
      id: "items",
      header: header.items,
      align: "end",
      cell: (row) => <span className="tabular-nums">{row.itemCount}</span>,
    },
    {
      id: "total",
      header: header.total,
      align: "end",
      cell: (row) => (
        <span className="font-semibold tabular-nums">{row.totalText}</span>
      ),
    },
    {
      id: "delivery",
      header: header.delivery,
      cell: (row) => (
        <div className="flex flex-col items-start gap-1">
          <DeliveryBadge status={row.status.delivery} t={t} />
          <span className="text-xs text-fg-muted">{row.courier}</span>
        </div>
      ),
    },
    {
      id: "payment",
      header: header.payment,
      cell: (row) => <MoneyBadge status={row.status.money} t={t} />,
    },
  ];
}
