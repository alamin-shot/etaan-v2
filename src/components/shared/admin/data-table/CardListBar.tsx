import type { RowData } from "@tanstack/react-table";

import { SortButton } from "./SortButton";
import { Checkbox } from "@/components/ui/checkbox";
import type { DataTableProps } from "@/types/components/shared/admin-list";

// Above the cards: tick all, and the same sorting as the table's headers.
export function CardListBar<T extends RowData>({
  rows,
  columns,
  rowId,
  sort,
  onSort,
  selection,
  t,
}: DataTableProps<T>) {
  const ids = rows.map(rowId);
  const sortable = onSort ? columns.filter((column) => column.sortable) : [];
  if (!selection && sortable.length === 0) return null;
  return (
    <div className="flex flex-wrap items-center gap-x-5 px-4 text-xs text-fg-muted">
      {selection ? (
        <Checkbox
          label={t.selectAll}
          checked={ids.every((id) => selection.selected.has(id))}
          onChange={() => selection.onToggleAll(ids)}
        />
      ) : null}
      {onSort
        ? sortable.map(({ id, header }) => (
            <SortButton
              key={id}
              id={id}
              header={header}
              sorted={sort?.id === id ? sort.direction : undefined}
              aria-pressed={sort?.id === id}
              onSort={onSort}
              t={t}
            />
          ))
        : null}
    </div>
  );
}
