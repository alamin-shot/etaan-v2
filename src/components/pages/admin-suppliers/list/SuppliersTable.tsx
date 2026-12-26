import { SupplierStatus } from "./SupplierStatus";
import { Amount, RowLink, ShortTime } from "@/components/shared/admin";
import { AdminList, RowCard } from "@/components/shared/admin/list";
import {
  supplierHref,
  suppliersHref,
} from "@/lib/admin/purchasing/purchasing-href";
import { staffTime } from "@/lib/date/staff-time";
import type { SupplierRow } from "@/types/api/admin/purchasing";
import type { SuppliersTableProps } from "@/types/components/pages/admin-suppliers";

// One row per supplier.
export function SuppliersTable(props: SuppliersTableProps) {
  const { list, query, tools, admin, t } = props;
  const s = t.suppliers;
  const link = ({ id, name }: SupplierRow) => (
    <RowLink href={supplierHref(id)}>{name}</RowLink>
  );
  return (
    <AdminList
      caption={s.heading}
      rows={list.items}
      rowId={(row) => row.id}
      rowName={(row) => row.name}
      columns={[
        { id: "name", header: s.name, cell: link },
        { id: "phone", header: s.phone, cell: (row) => row.phone },
        {
          id: "purchases",
          header: s.purchases,
          align: "end",
          cell: (row) => row.purchases,
        },
        {
          id: "spent",
          header: s.spent,
          align: "end",
          cell: (row) => <Amount money={row.spent} />,
        },
        {
          id: "last",
          header: s.last,
          cell: ({ lastPurchaseAt }) =>
            lastPurchaseAt ? (
              <ShortTime time={staffTime(lastPurchaseAt, admin.today)} />
            ) : (
              s.never
            ),
        },
        {
          id: "status",
          header: s.status,
          cell: (row) => <SupplierStatus active={row.active} t={t} />,
        },
      ]}
      card={(row) => (
        <RowCard
          title={link(row)}
          side={<SupplierStatus active={row.active} t={t} />}
          details={[row.phone, <Amount key="spent" money={row.spent} />]}
        />
      )}
      pages={{ ...list, hrefFor: (n) => suppliersHref(query, n) }}
      tools={tools}
      item={({ active }) => ({ opens: true, active })}
      t={admin.list}
    />
  );
}
