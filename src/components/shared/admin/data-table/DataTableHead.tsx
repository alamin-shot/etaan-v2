import type { RowData } from "@tanstack/react-table";
import { SelectBox } from "./SelectBox";
import { SortButton } from "./SortButton";
import type { DataTableProps } from "@/types/components/shared/admin-list";

const ARIA_SORT = { asc: "ascending", desc: "descending" } as const;

// Column headers: a sortable column is a button; the sorted one carries aria-sort.
export function DataTableHead<T extends RowData>({
  rows,
  columns,
  rowId,
  sort,
  onSort,
  selection,
  t,
}: DataTableProps<T>) {
  const ids = rows.map(rowId);
  const all = ids.length > 0 && ids.every((id) => selection?.selected.has(id));
  return (
    <thead className="bg-bg-subtle text-xs text-fg-muted">
      <tr>
        {selection ? (
          <th scope="col" className="w-10">
            <SelectBox
              label={t.selectAll}
              checked={all}
              disabled={ids.length === 0}
              onChange={() => selection.onToggleAll(ids)}
            />
          </th>
        ) : null}
        {columns.map((column) => {
          const sorted = sort?.id === column.id ? sort.direction : undefined;
          return (
            <th
              key={column.id}
              scope="col"
              aria-sort={sorted ? ARIA_SORT[sorted] : undefined}
              className={column.align === "end" ? "text-right" : undefined}
            >
              {column.head ??
                (column.sortable && onSort ? (
                  <SortButton
                    id={column.id}
                    header={column.header}
                    sorted={sorted}
                    onSort={onSort}
                    t={t}
                  />
                ) : (
                  <span className="font-medium tracking-wide uppercase">
                    {column.header}
                  </span>
                ))}
            </th>
          );
        })}
      </tr>
    </thead>
  );
}
