import type { RowData } from "@tanstack/react-table";

import { CardListBar } from "./CardListBar";
import { SelectBox } from "./SelectBox";
import { cn } from "@/lib/cn";
import { fill } from "@/lib/text/fill";
import type { CardListProps } from "@/types/components/shared/admin-data-table";

// A table's rows as cards on a phone (D-310), with the same ticks and sorting. CSS shows either the
// cards or the table, so both are in the server's HTML and nothing jumps.
export function CardList<T extends RowData>({
  card,
  ...table
}: CardListProps<T>) {
  const { caption, rows, rowId, rowName, selection, t } = table;
  return (
    <section aria-label={caption} className="flex flex-col gap-3 md:hidden">
      <CardListBar {...table} />
      <ul className="flex flex-col gap-3">
        {rows.map((row) => {
          const id = rowId(row);
          const ticked = selection?.selected.has(id) ?? false;
          return (
            <li
              key={id}
              className={cn(
                "flex gap-3 rounded-card border border-border p-4 text-sm shadow-sm",
                ticked ? "admin-highlight" : "bg-bg",
              )}
            >
              {selection ? (
                <SelectBox
                  label={fill(t.selectRow, { name: rowName(row) })}
                  checked={ticked}
                  onChange={() => selection.onToggle(id)}
                />
              ) : null}
              <div className="min-w-0 flex-1">{card(row)}</div>
            </li>
          );
        })}
      </ul>
    </section>
  );
}
