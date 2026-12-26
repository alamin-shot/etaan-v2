import { ParcelState } from "./ParcelState";
import { ParcelTracking } from "./ParcelTracking";
import { Amount, RowLink } from "@/components/shared/admin";
import { ContactButtons } from "@/components/shared/admin/contact";
import { AdminList, RowCard } from "@/components/shared/admin/list";
import { parcelsHref } from "@/lib/admin/delivery/delivery-href";
import { orderHref } from "@/lib/admin/orders/orders-href";
import type { Parcel } from "@/types/api/admin/delivery";
import type { ParcelsTableProps } from "@/types/components/pages/admin-delivery";

// One row per parcel, with the customer one click away.
export function ParcelsTable(props: ParcelsTableProps) {
  const { list, query, tools, admin, t } = props;
  const p = t.parcels;
  const order = ({ order: { id, number } }: Parcel) => (
    <RowLink href={orderHref(id)}>{number}</RowLink>
  );
  const contact = ({ customer }: Parcel) => (
    <ContactButtons {...customer} t={admin.contactButtons} />
  );
  return (
    <AdminList
      caption={t.tabs.parcels}
      rows={list.items}
      rowId={(row) => row.order.id}
      rowName={(row) => row.order.number}
      columns={[
        { id: "order", header: p.order, cell: order },
        {
          id: "days",
          header: p.state,
          cell: (row) => <ParcelState row={row} t={t} />,
        },
        { id: "courier", header: p.courier, cell: (row) => row.courier.name },
        {
          id: "tracking",
          header: p.tracking,
          cell: (row) => <ParcelTracking row={row} t={t} />,
        },
        {
          id: "customer",
          header: p.customer,
          cell: (row) => (
            <div className="flex flex-col gap-2">
              {row.customer.name}
              {contact(row)}
            </div>
          ),
        },
        {
          id: "toCollect",
          header: p.collect,
          align: "end",
          cell: (row) => <Amount money={row.toCollect} />,
        },
      ]}
      card={(row) => (
        <RowCard
          title={order(row)}
          side={<ParcelState row={row} t={t} />}
          details={[row.customer.name, row.courier.name, row.trackingNumber]}
        >
          {contact(row)}
        </RowCard>
      )}
      pages={{ ...list, hrefFor: (n) => parcelsHref(query, n) }}
      tools={tools}
      t={admin.list}
    />
  );
}
