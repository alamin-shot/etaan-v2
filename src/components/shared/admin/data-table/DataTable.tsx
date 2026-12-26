"use client";

import type { RowData } from "@tanstack/react-table";
import { CardList } from "./CardList";
import { DataTableBody } from "./DataTableBody";
import { DataTableHead } from "./DataTableHead";
import { TableFrame } from "./TableFrame";
import { useDataTable } from "@/hooks/admin/common/use-data-table";
import type { DataTableProps } from "@/types/components/shared/admin-list";

// Admin list table (plan 07 §4, D-163): server-sorted and paged; optional ticked rows for bulk
// actions. A caption for screen readers, two row densities. With `card`, phones get cards instead.
export function DataTable<T extends RowData>(props: DataTableProps<T>) {
  const view = useDataTable(props.rows, props.columns, props.rowId);
  const { card, ...table } = props;
  const cards = card && props.rows.length > 0;
  return (
    <>
      {cards ? <CardList {...table} card={card} /> : null}
      <TableFrame
        caption={props.caption}
        density={props.density}
        className={cards ? "max-md:hidden" : undefined}
      >
        <DataTableHead {...table} />
        <DataTableBody {...table} rows={view} />
      </TableFrame>
    </>
  );
}
