import { StockReason } from "./StockReason";
import { RowLink, ShortTime } from "@/components/shared/admin";
import { AdminList, RowCard } from "@/components/shared/admin/list";
import { productEditorHref } from "@/lib/admin/products/editor-values";
import { stockHistoryHref } from "@/lib/admin/purchasing/purchasing-href";
import { staffTime } from "@/lib/date/staff-time";
import type { StockChange } from "@/types/api/admin/purchasing";
import type { StockHistoryTableProps } from "@/types/components/pages/admin-stock-tools";

// One row per change, newest first.
export function StockHistoryTable(props: StockHistoryTableProps) {
  const { list, query, tools, admin, t } = props;
  const time = ({ at }: StockChange) => (
    <ShortTime time={staffTime(at, admin.today)} />
  );
  const item = ({ item: { productId, name, options } }: StockChange) => (
    <div className="flex min-w-36 flex-col">
      <RowLink href={productEditorHref(productId)}>{name}</RowLink>
      <span className="text-xs text-fg-muted">{options}</span>
    </div>
  );
  const change = ({ change: n }: StockChange) => (
    <span className="font-semibold tabular-nums">
      {n > 0 ? `+${n}` : `−${Math.abs(n)}`}
    </span>
  );
  return (
    <AdminList
      caption={t.heading}
      rows={list.items}
      rowId={(row) => row.id}
      rowName={(row) => row.item.name}
      columns={[
        { id: "at", header: t.at, cell: time },
        { id: "item", header: t.item, cell: item },
        { id: "change", header: t.change, align: "end", cell: change },
        { id: "left", header: t.left, align: "end", cell: (row) => row.left },
        {
          id: "reason",
          header: t.reason,
          cell: (row) => <StockReason row={row} t={t} />,
        },
        { id: "by", header: t.by, cell: (row) => row.by ?? t.none },
      ]}
      card={(row) => (
        <RowCard
          title={item(row)}
          side={change(row)}
          details={[row.by, time(row)]}
        >
          <StockReason row={row} t={t} />
        </RowCard>
      )}
      pages={{ ...list, hrefFor: (n) => stockHistoryHref(query, n) }}
      tools={tools}
      t={admin.list}
    />
  );
}
