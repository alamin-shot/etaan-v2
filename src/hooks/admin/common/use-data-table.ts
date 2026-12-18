"use client";

import { flexRender, tableFeatures, useTable } from "@tanstack/react-table";
import type { RowData } from "@tanstack/react-table";

import type { AdminColumn } from "@/types/components/shared/admin-list";
import type { TableRowView } from "@/types/hooks/admin-list";

// Core table only (D-163): rows come sorted, filtered and paged from the server, and ticked rows
// live in the admin ui store, so no sorting or selection feature is switched on here.
const features = tableFeatures({});

// Returns plain rows with their rendered cells, ready for a stateless table body.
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
      cell: ({ row }) => column.cell(row.original),
    })),
    getRowId: (row) => rowId(row),
  });
  return table.getRowModel().rows.map((row) => ({
    id: row.id,
    original: row.original,
    cells: row.getAllCells().map((cell) => ({
      id: cell.id,
      content: flexRender(cell.column.columnDef.cell, cell.getContext()),
    })),
  }));
}
