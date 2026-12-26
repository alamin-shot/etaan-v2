import { PurchaseStatus } from "./PurchaseStatus";
import { Amount, RowLink } from "@/components/shared/admin";
import { AdminList, ListEmpty, RowCard } from "@/components/shared/admin/list";
import {
  purchaseHref,
  purchasesHref,
} from "@/lib/admin/purchasing/purchasing-href";
import { formatLongDate } from "@/lib/date/format-long-date";
import type { PurchaseRow } from "@/types/api/admin/purchasing";
import type { PurchasesTableProps } from "@/types/components/pages/admin-purchases";

// One row per purchase; on a supplier's page its last ones.
export function PurchasesTable({ rows, list, admin, t }: PurchasesTableProps) {
  const p = t.purchases;
  const link = ({ id, number }: PurchaseRow) => (
    <RowLink href={purchaseHref(id)}>{number}</RowLink>
  );
  return (
    <AdminList
      caption={list ? p.heading : t.suppliers.recent}
      rows={rows}
      rowId={(row) => row.id}
      rowName={(row) => row.number}
      columns={[
        { id: "number", header: p.number, cell: link },
        {
          id: "supplier",
          header: p.supplier,
          cell: (row) => row.supplier.name,
        },
        { id: "date", header: p.date, cell: (row) => formatLongDate(row.date) },
        {
          id: "pieces",
          header: p.pieces,
          align: "end",
          cell: (row) => row.pieces,
        },
        {
          id: "total",
          header: p.total,
          align: "end",
          cell: (row) => <Amount money={row.total} />,
        },
        {
          id: "status",
          header: p.status,
          cell: (row) => <PurchaseStatus status={row.status} t={t} />,
        },
      ]}
      card={(row) => (
        <RowCard
          title={link(row)}
          side={<PurchaseStatus status={row.status} t={t} />}
          details={[
            row.supplier.name,
            formatLongDate(row.date),
            <Amount key="total" money={row.total} />,
          ]}
        />
      )}
      empty={list ? undefined : <ListEmpty text={p.none} />}
      pages={
        list && { ...list.list, hrefFor: (n) => purchasesHref(list.query, n) }
      }
      tools={list?.tools}
      item={() => ({ opens: true })}
      t={admin.list}
    />
  );
}
