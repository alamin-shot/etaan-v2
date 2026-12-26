import type { RowData } from "@tanstack/react-table";

import { ItemMenu } from "./ItemMenu";
import { RowTick } from "./RowTick";
import { SortLink } from "./SortLink";
import { TickAll } from "./TickAll";
import { fill } from "@/lib/text/fill";
import type { ToolColumnsInput } from "@/types/components/shared/admin-items";
import type { AdminColumn } from "@/types/components/shared/admin-list";

// A list's columns with the tools of plan 26: ticks in front, sorting headings, no hidden ones, the
// ⋯ menu at the end.
export function toolColumns<T extends RowData>({
  tools,
  columns,
  rows,
  rowId,
  rowName,
  item,
  t,
}: ToolColumnsInput<T>): AdminColumn<T>[] {
  const { items, prefs, sortable } = tools;
  const shown = columns
    .filter(({ id }, index) => index === 0 || !prefs.hidden.includes(id))
    .map((column) =>
      sortable.includes(column.id)
        ? {
            ...column,
            head: <SortLink {...column} tools={tools} t={t} />,
          }
        : column,
    );
  if (!items || !item) return shown;
  const { kind, actions } = items;
  const tick: AdminColumn<T> = {
    id: "tick",
    header: t.selectAll,
    head: <TickAll ids={rows.map(rowId)} label={t.selectAll} />,
    cell: (row) => (
      <RowTick
        id={rowId(row)}
        label={fill(t.selectRow, { name: rowName(row) })}
      />
    ),
  };
  const menu: AdminColumn<T> = {
    id: "menu",
    header: tools.t.items.menu,
    align: "end",
    cell: (row) => (
      <ItemMenu
        kind={kind}
        actions={actions}
        row={{ id: rowId(row), name: rowName(row), ...item(row) }}
        t={tools.t.items}
      />
    ),
  };
  return [...(actions.length ? [tick] : []), ...shown, menu];
}
