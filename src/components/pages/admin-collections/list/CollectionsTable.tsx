import { CollectionStatus } from "@/components/pages/admin-collections/CollectionStatus";
import { RowLink, ShortTime } from "@/components/shared/admin";
import { AdminList, RowCard } from "@/components/shared/admin/list";
import {
  collectionHref,
  collectionsHref,
} from "@/lib/admin/products/product-tools-href";
import { staffTime } from "@/lib/date/staff-time";
import type { CollectionRow } from "@/types/api/admin/product-tools";
import type { CollectionsTableProps } from "@/types/components/pages/admin-product-tools";

// One row per collection.
export function CollectionsTable(props: CollectionsTableProps) {
  const { list, query, tools, admin, t } = props;
  const link = ({ id, name }: CollectionRow) => (
    <RowLink href={collectionHref(id)}>{name}</RowLink>
  );
  const status = ({ active }: CollectionRow) => (
    <CollectionStatus active={active} t={t} />
  );
  return (
    <AdminList
      caption={t.heading}
      rows={list.items}
      rowId={(row) => row.id}
      rowName={(row) => row.name}
      columns={[
        { id: "name", header: t.name, cell: link },
        {
          id: "products",
          header: t.count,
          align: "end",
          cell: (row) => row.products,
        },
        {
          id: "used",
          header: t.used,
          cell: (row) => (row.onHome ? t.usedYes : t.usedNo),
        },
        { id: "status", header: t.status, cell: status },
        {
          id: "updated",
          header: t.updated,
          cell: ({ updatedAt }) => (
            <ShortTime time={staffTime(updatedAt, admin.today)} />
          ),
        },
      ]}
      card={(row) => (
        <RowCard
          title={link(row)}
          side={status(row)}
          details={[`${t.count}: ${row.products}`, row.onHome ? t.used : null]}
        />
      )}
      pages={{ ...list, hrefFor: (n) => collectionsHref(query, n) }}
      tools={tools}
      item={({ active }) => ({ opens: true, active })}
      t={admin.list}
    />
  );
}
