import type { RowData } from "@tanstack/react-table";
import { SelectBox } from "./SelectBox";
import { Icon } from "@/components/ui/icon";
import { fill } from "@/lib/text/fill";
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
              {column.sortable && onSort ? (
                <button
                  type="button"
                  onClick={() => onSort(column.id)}
                  aria-label={fill(t.sortBy, { column: column.header })}
                  className="inline-flex items-center gap-1 font-medium tracking-wide uppercase hover:text-fg focus-visible:outline-2 focus-visible:outline-focus"
                >
                  {column.header}
                  <Icon
                    name={sorted === "desc" ? "chevron-down" : "chevron-up"}
                    size={16}
                    className={sorted ? undefined : "opacity-30"}
                  />
                </button>
              ) : (
                <span className="font-medium tracking-wide uppercase">
                  {column.header}
                </span>
              )}
            </th>
          );
        })}
      </tr>
    </thead>
  );
}
