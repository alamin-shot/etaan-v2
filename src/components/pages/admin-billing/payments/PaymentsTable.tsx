import { PaymentOrder } from "./PaymentOrder";
import { Amount, ShortTime } from "@/components/shared/admin";
import { AdminList, RowCard } from "@/components/shared/admin/list";
import { paymentsHref } from "@/lib/admin/billing/billing-href";
import { staffTime } from "@/lib/date/staff-time";
import type { PaymentsTableProps } from "@/types/components/pages/admin-billing";

// One row per amount. A correction stands on its own, with its own sign.
export function PaymentsTable(props: PaymentsTableProps) {
  const { list, query, tools, admin, t } = props;
  const p = t.payments;
  return (
    <AdminList
      caption={t.tabs.payments}
      rows={list.items}
      rowId={(row) => row.id}
      rowName={(row) => row.order?.number ?? row.id}
      columns={[
        {
          id: "order",
          header: p.order,
          cell: (row) => <PaymentOrder row={row} t={t} />,
        },
        { id: "way", header: p.way, cell: (row) => t.way[row.method] },
        {
          id: "reference",
          header: p.reference,
          cell: (row) => row.reference ?? p.none,
        },
        { id: "by", header: p.by, cell: (row) => row.by },
        {
          id: "at",
          header: p.at,
          cell: (row) => <ShortTime time={staffTime(row.at, admin.today)} />,
        },
        {
          id: "amount",
          header: p.amount,
          align: "end",
          cell: (row) => (
            <Amount money={row.amount} minus={row.direction === "out"} />
          ),
        },
      ]}
      card={(row) => (
        <RowCard
          title={<PaymentOrder row={row} t={t} />}
          side={<Amount money={row.amount} minus={row.direction === "out"} />}
          details={[
            t.way[row.method],
            row.reference,
            <ShortTime key="at" time={staffTime(row.at, admin.today)} />,
          ]}
        />
      )}
      pages={{ ...list, hrefFor: (n) => paymentsHref(query, n) }}
      tools={tools}
      t={admin.list}
    />
  );
}
