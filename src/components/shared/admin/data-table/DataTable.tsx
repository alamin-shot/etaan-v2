"use client";

import type { RowData } from "@tanstack/react-table";
import { DataTableBody } from "./DataTableBody";
import { DataTableHead } from "./DataTableHead";
import { useDataTable } from "@/hooks/admin/common/use-data-table";
import { cn } from "@/lib/cn";
import type { DataTableProps } from "@/types/components/shared/admin-list";

// Admin list table (plan 07 §4, D-163): server-sorted and paged; optional ticked rows for bulk
// actions. Sticky header, a caption for screen readers, two row densities.
export function DataTable<T extends RowData>(props: DataTableProps<T>) {
  const { caption, rows, columns, rowId, density = "comfortable" } = props;
  const view = useDataTable(rows, columns, rowId);
  return (
    <div className="relative overflow-x-auto rounded-card border border-border bg-bg shadow-sm">
      <table
        className={cn(
          "w-full border-collapse text-left text-sm",
          "[&_td]:px-4 [&_th]:px-4 [&_th]:py-3",
          density === "compact" ? "[&_td]:py-1.5" : "[&_td]:py-3",
        )}
      >
        <caption className="sr-only">{caption}</caption>
        <DataTableHead {...props} />
        <DataTableBody {...props} rows={view} />
      </table>
    </div>
  );
}
