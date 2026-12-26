import { PayoutStatus } from "./PayoutStatus";
import { Amount, RowLink } from "@/components/shared/admin";
import { AdminList, RowCard } from "@/components/shared/admin/list";
import { payoutHref, payoutsHref } from "@/lib/admin/billing/billing-href";
import { formatLongDate } from "@/lib/date/format-long-date";
import type { PayoutsTableProps } from "@/types/components/pages/admin-billing";

// One row per payout.
export function PayoutsTable(props: PayoutsTableProps) {
  const { list, query, tools, admin, t } = props;
  const p = t.payouts;
  return (
    <AdminList
      caption={t.tabs.payouts}
      rows={list.items}
      rowId={(row) => row.id}
      rowName={(row) => row.reference}
      columns={[
        {
          id: "reference",
          header: p.reference,
          cell: (row) => (
            <RowLink href={payoutHref(row.id)}>{row.reference}</RowLink>
          ),
        },
        { id: "courier", header: p.courier, cell: (row) => row.name },
        {
          id: "paidAt",
          header: p.paidAt,
          cell: (row) => formatLongDate(row.paidAt),
        },
        {
          id: "parcels",
          header: p.parcels,
          align: "end",
          cell: (row) => row.parcels,
        },
        {
          id: "expected",
          header: p.expected,
          align: "end",
          cell: (row) => <Amount money={row.expected} />,
        },
        {
          id: "received",
          header: p.received,
          align: "end",
          cell: (row) => <Amount money={row.received} />,
        },
        {
          id: "status",
          header: p.status,
          cell: (row) => <PayoutStatus status={row.status} t={t} />,
        },
      ]}
      card={(row) => (
        <RowCard
          title={<RowLink href={payoutHref(row.id)}>{row.reference}</RowLink>}
          side={<PayoutStatus status={row.status} t={t} />}
          details={[
            row.name,
            formatLongDate(row.paidAt),
            <Amount key="received" money={row.received} />,
          ]}
        />
      )}
      pages={{ ...list, hrefFor: (n) => payoutsHref(query, n) }}
      tools={tools}
      t={admin.list}
    />
  );
}
