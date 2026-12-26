import { RestoreButton } from "./RestoreButton";
import { ShortTime } from "@/components/shared/admin";
import { AdminList, ListEmpty, RowCard } from "@/components/shared/admin/list";
import { binHref } from "@/lib/admin/items/bin-href";
import { daysUntil } from "@/lib/date/days-until";
import { staffTime } from "@/lib/date/staff-time";
import { fill } from "@/lib/text/fill";
import type { BinItem } from "@/types/admin/items";
import type { BinTableProps } from "@/types/components/pages/admin-bin";

// One row per deleted thing, the newest first.
export function BinTable({ list, query, admin, t }: BinTableProps) {
  const b = t.bin;
  const deleted = ({ deletedAt }: BinItem) => (
    <ShortTime time={staffTime(deletedAt, admin.today)} />
  );
  const goes = ({ goesAt }: BinItem) =>
    fill(b.days, { days: String(daysUntil(goesAt)) });
  const filtered = Boolean(query.q || query.kind);
  return (
    <AdminList
      caption={b.heading}
      rows={list.items}
      rowId={(row) => `${row.kind}-${row.id}`}
      rowName={(row) => row.name}
      columns={[
        {
          id: "name",
          header: b.name,
          cell: (row) => <span className="font-medium">{row.name}</span>,
        },
        { id: "kind", header: b.kind, cell: (row) => b.kinds[row.kind] },
        { id: "deleted", header: b.deleted, cell: deleted },
        { id: "by", header: b.by, cell: (row) => row.deletedBy },
        { id: "goes", header: b.goes, cell: goes },
        {
          id: "restore",
          header: b.restore,
          align: "end",
          cell: (row) => <RestoreButton item={row} t={t} />,
        },
      ]}
      card={(row) => (
        <RowCard
          title={<span className="font-medium">{row.name}</span>}
          details={[b.kinds[row.kind], row.deletedBy, goes(row)]}
        >
          <RestoreButton item={row} t={t} />
        </RowCard>
      )}
      empty={filtered ? undefined : <ListEmpty text={b.empty} />}
      pages={{ ...list, hrefFor: (n) => binHref(query, n) }}
      t={admin.list}
    />
  );
}
