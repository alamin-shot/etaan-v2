import type { RowData } from "@tanstack/react-table";
import { SelectBox } from "./SelectBox";
import { cn } from "@/lib/cn";
import { fill } from "@/lib/text/fill";
import type { DataTableBodyProps } from "@/types/components/shared/admin-data-table";

// Rows from the core table model; an empty list says so in one full-width cell.
export function DataTableBody<T extends RowData>({
  rows,
  columns,
  rowName,
  selection,
  t,
}: DataTableBodyProps<T>) {
  const width = columns.length + (selection ? 1 : 0);
  if (rows.length === 0) {
    return (
      <tbody>
        <tr>
          <td colSpan={width} className="py-10 text-center text-fg-muted">
            {t.noResults}
          </td>
        </tr>
      </tbody>
    );
  }
  return (
    <tbody>
      {rows.map((row) => (
        <tr
          key={row.id}
          className={cn(
            "border-t border-border transition-colors duration-(--duration-fast)",
            selection?.selected.has(row.id)
              ? "admin-highlight"
              : "hover:bg-bg-subtle",
          )}
        >
          {selection ? (
            <td>
              <SelectBox
                label={fill(t.selectRow, { name: rowName(row.original) })}
                checked={selection.selected.has(row.id)}
                onChange={() => selection.onToggle(row.id)}
              />
            </td>
          ) : null}
          {row.cells.map((cell, index) => (
            <td
              key={cell.id}
              className={
                columns[index]?.align === "end" ? "text-right" : undefined
              }
            >
              {cell.content}
            </td>
          ))}
        </tr>
      ))}
    </tbody>
  );
}
