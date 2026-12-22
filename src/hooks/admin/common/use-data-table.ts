"use client";

import { tableFeatures, useTable } from "@tanstack/react-table";
import type { RowData } from "@tanstack/react-table";

import type { AdminColumn } from "@/types/components/shared/admin-list";
import type { TableRowView } from "@/types/hooks/admin-list";

// Core table only (D-163): rows come sorted, filtered and paged from the server, and ticked rows
// live in the admin ui store, so no sorting or selection feature is switched on here.
const features = tableFeatures({});

// Returns plain rows with their rendered cells, ready for a stateless table body. Cells are called
// directly: flexRender would treat each new cell function as a new component and rebuild every cell
// on every render, which loses the focus and the button a menu is attached to (D-277).
export function useDataTable<T extends RowData>(
  rows: readonly T[],
  columns: readonly AdminColumn<T>[],
  rowId: (row: T) => string,
): TableRowView<T>[] {
  const table = useTable<typeof features, T>({
    features,
    data: rows,
    columns: columns.map((column) => ({
      id: column.id,
      header: column.header,
    })),
    getRowId: (row) => rowId(row),
  });
  return table.getRowModel().rows.map((row) => ({
    id: row.id,
    original: row.original,
    cells: row.getAllCells().map((cell, index) => ({
      id: cell.id,
      content: columns[index]?.cell(row.original),
    })),
  }));
}
