import { ordersPrintHref } from "@/lib/admin/orders/orders-href";
import type { BulkAction } from "@/types/components/shared/admin-list";
import type { OrderBulkInput } from "@/types/hooks/admin-order-bulk";

const STEPS = [
  { to: "confirmed", from: ["placed"], code: "orders.approve" },
  { to: "packed", from: ["confirmed"], code: "orders.edit" },
  { to: "shipped", from: ["packed", "delivery_failed"], code: "orders.edit" },
] as const;

// What this role may do with ticked orders: the next step when every one of them can take it (order
// desk), print their packing slips and invoices, mark them as settled (while there are no payouts). The server checks all of it again.
export function orderBulkActions({
  can,
  rows,
  step,
  settle,
  desk,
  prints,
  t,
}: OrderBulkInput): BulkAction[] {
  const ids = rows.map(({ id }) => id);
  const payouts = prints.some(({ kind }) => kind === "invoice");
  const next = STEPS.filter(
    ({ from, code }) =>
      can(code) &&
      rows.length > 0 &&
      rows.every(({ status }) => from.some((one) => one === status.delivery)),
  );
  return [
    ...(desk
      ? next.map(({ to }) => ({
          id: to,
          label: desk.bulk[to],
          onSelect: () => step(to),
        }))
      : []),
    ...(can("orders.edit")
      ? [
          {
            id: "print",
            label: t.printSlips,
            href: ordersPrintHref(ids, "packing-slip"),
            newTab: true,
          },
          ...prints.map(({ kind, label }) => ({
            id: kind,
            label,
            href: ordersPrintHref(ids, kind),
            newTab: true,
          })),
        ]
      : []),
    ...(!payouts && can("orders.settle")
      ? [{ id: "settle", label: t.settle.action, onSelect: settle }]
      : []),
  ];
}
