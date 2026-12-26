import { ChangeBackButton } from "./ChangeBackButton";
import { ShortTime } from "@/components/shared/admin";
import { AdminList, ListEmpty, RowCard } from "@/components/shared/admin/list";
import { changeWords } from "@/lib/admin/products/product-change";
import { staffTime } from "@/lib/date/staff-time";
import type { ChangeEntry } from "@/types/admin/product-changes";
import type { ProductChangesTableProps } from "@/types/components/pages/admin-product-changes";

// One row per change, the newest first.
export function ProductChangesTable({
  items,
  admin,
  t,
}: ProductChangesTableProps) {
  const l = t.list;
  const what = ({ change, target }: ChangeEntry) =>
    changeWords(change, target, t.words);
  const at = (row: ChangeEntry) => (
    <ShortTime time={staffTime(row.at, admin.today)} />
  );
  const back = (row: ChangeEntry) =>
    row.canGoBack ? (
      <ChangeBackButton
        id={row.id}
        name={what(row)}
        failed={admin.editor.failed}
        t={t}
      />
    ) : null;
  return (
    <AdminList
      caption={l.heading}
      rows={items}
      rowId={(row) => row.id}
      rowName={what}
      columns={[
        { id: "at", header: l.at, cell: at },
        {
          id: "what",
          header: l.what,
          cell: (row) => <span className="font-medium">{what(row)}</span>,
        },
        {
          id: "products",
          header: l.products,
          align: "end",
          cell: (row) => row.products,
        },
        { id: "by", header: l.by, cell: (row) => row.by },
        { id: "reason", header: l.reason, cell: (row) => row.reason },
        { id: "back", header: l.action, align: "end", cell: back },
      ]}
      card={(row) => (
        <RowCard
          title={<span className="font-medium">{what(row)}</span>}
          side={at(row)}
          details={[row.by, row.reason]}
        >
          {back(row)}
        </RowCard>
      )}
      empty={<ListEmpty text={l.empty} />}
      t={admin.list}
    />
  );
}
