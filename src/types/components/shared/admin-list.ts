import type { RowData } from "@tanstack/react-table";
import type { ReactNode } from "react";

import type { AdminMessages } from "@/types/forms/admin";
import type { ProductStatus } from "@/types/catalog/product-status";
import type { TABLE_DENSITIES } from "@/constants/admin/list";
import type { TableRowView } from "@/types/hooks/admin-list";

export type AdminListText = AdminMessages["list"];

export type SortDirection = "asc" | "desc";
export type ListSort = { id: string; direction: SortDirection };
export type TableDensity = (typeof TABLE_DENSITIES)[number];

// One column of an admin list. Sorting happens on the server: the table only reports clicks.
export type AdminColumn<T extends RowData> = {
  id: string;
  header: string;
  cell: (row: T) => ReactNode;
  sortable?: boolean;
  align?: "start" | "end";
};

export type DataTableSelection = {
  selected: ReadonlySet<string>;
  onToggle: (id: string) => void;
  onToggleAll: (ids: string[]) => void;
};

export type DataTableProps<T extends RowData> = {
  caption: string;
  rows: readonly T[];
  columns: readonly AdminColumn<T>[];
  rowId: (row: T) => string;
  rowName: (row: T) => string;
  t: AdminListText;
  sort?: ListSort;
  onSort?: (id: string) => void;
  selection?: DataTableSelection;
  density?: TableDensity;
};

export type TableFrameProps = {
  caption: string;
  density?: TableDensity;
  children: ReactNode;
};

// A button, or with `href` a file download link (e.g. export the ticked rows).
export type BulkAction = {
  id: string;
  label: string;
  danger?: boolean;
} & (
  { onSelect: () => void; href?: never } | { href: string; onSelect?: never }
);

export type BulkActionBarProps = {
  count: number;
  actions: readonly BulkAction[];
  onClear: () => void;
  t: AdminListText;
};

export type ListSummaryProps = {
  page: number;
  pageSize: number;
  total: number;
  t: AdminListText;
};

export type MenuBadgeProps = {
  hidden: boolean;
  t: Pick<AdminMessages["categories"], "hidden" | "shown">;
};

export type StatusBadgeProps = { status: ProductStatus; label: string };

export type DataTableBodyProps<T extends RowData> = Omit<
  DataTableProps<T>,
  "rows"
> & { rows: TableRowView<T>[] };

export type SelectBoxProps = {
  label: string;
  checked: boolean;
  disabled?: boolean;
  onChange: () => void;
};

export type ListEmptyProps = {
  text: string;
  /** The way back, e.g. a "Clear filters" link. */
  children?: ReactNode;
};
