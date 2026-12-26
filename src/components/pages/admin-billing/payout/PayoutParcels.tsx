import { Amount, RowLink, ShortTime } from "@/components/shared/admin";
import { AdminList, RowCard } from "@/components/shared/admin/list";
import { orderHref } from "@/lib/admin/orders/orders-href";
import { staffTime } from "@/lib/date/staff-time";
import type { PayoutParcelsProps } from "@/types/components/pages/admin-billing";

// The parcels this payout was for.
export function PayoutParcels({ payout, admin, t }: PayoutParcelsProps) {
  const p = t.payouts;
  return (
    <AdminList
      caption={p.parcels}
      rows={payout.parcels}
      rowId={(row) => row.orderId}
      rowName={(row) => row.number}
      columns={[
        {
          id: "number",
          header: p.number,
          cell: (row) => (
            <RowLink href={orderHref(row.orderId)}>{row.number}</RowLink>
          ),
        },
        {
          id: "tracking",
          header: p.tracking,
          cell: (row) => row.trackingNumber ?? t.payments.none,
        },
        {
          id: "delivered",
          header: p.delivered,
          cell: (row) => (
            <ShortTime time={staffTime(row.deliveredAt, admin.today)} />
          ),
        },
        {
          id: "cash",
          header: p.cash,
          align: "end",
          cell: (row) => <Amount money={row.cash} />,
        },
        {
          id: "fee",
          header: p.fee,
          align: "end",
          cell: (row) => <Amount money={row.fee} minus />,
        },
      ]}
      card={(row) => (
        <RowCard
          title={<RowLink href={orderHref(row.orderId)}>{row.number}</RowLink>}
          side={<Amount money={row.cash} />}
          details={[row.trackingNumber]}
        />
      )}
      t={admin.list}
    />
  );
}
