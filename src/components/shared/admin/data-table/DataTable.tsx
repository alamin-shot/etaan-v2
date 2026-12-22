"use client";

import type { RowData } from "@tanstack/react-table";
import { DataTableBody } from "./DataTableBody";
import { DataTableHead } from "./DataTableHead";
import { TableFrame } from "./TableFrame";
import { useDataTable } from "@/hooks/admin/common/use-data-table";
import type { DataTableProps } from "@/types/components/shared/admin-list";

// Admin list table (plan 07 §4, D-163): server-sorted and paged; optional ticked rows for bulk
// actions. A caption for screen readers, two row densities.
export function DataTable<T extends RowData>(props: DataTableProps<T>) {
  const view = useDataTable(props.rows, props.columns, props.rowId);
  return (
    <TableFrame caption={props.caption} density={props.density}>
      <DataTableHead {...props} />
      <DataTableBody {...props} rows={view} />
    </TableFrame>
  );
}
