import type { RowData } from "@tanstack/react-table";

import { ItemMenu } from "./ItemMenu";
import { RowTick } from "./RowTick";
import { fill } from "@/lib/text/fill";
import type { ToolCardProps } from "@/types/components/shared/admin-items";

// A row's card on a phone, with its tick box and ⋯ menu.
export function ToolCard<T extends RowData>({
  tools,
  row,
  rowId,
  rowName,
  item,
  t,
  children,
}: ToolCardProps<T>) {
  const { items } = tools;
  if (!items || !item) return children;
  const id = rowId(row);
  const name = rowName(row);
  return (
    <div className="flex items-start gap-3">
      {items.actions.length ? (
        <RowTick id={id} label={fill(t.selectRow, { name })} />
      ) : null}
      <div className="min-w-0 flex-1">{children}</div>
      <ItemMenu
        kind={items.kind}
        actions={items.actions}
        row={{ id, name, ...item(row) }}
        t={tools.t.items}
      />
    </div>
  );
}
