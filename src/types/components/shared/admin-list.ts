import type { RowData } from "@tanstack/react-table";
import type { ReactNode } from "react";

import type { AdminMessages } from "@/types/forms/admin";
import type { TABLE_DENSITIES } from "@/constants/admin/list";

export type AdminListText = AdminMessages["list"];

export type SortDirection = "asc" | "desc";
export type ListSort = { id: string; direction: SortDirection };
export type TableDensity = (typeof TABLE_DENSITIES)[number];

// One column of an admin list. Sorting happens on the server: the table only reports clicks.
export type AdminColumn<T extends RowData> = {
  id: string;
  header: string;
  /** Instead of the plain heading: a sort link or a tick box. */
  head?: ReactNode;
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
  /** One row as a card: phones show these instead of the table. */
  card?: (row: T) => ReactNode;
};

// A button, or with `href` a link: a file download, or a page in a new tab.
export type BulkAction = {
  id: string;
  label: string;
  danger?: boolean;
} & (
  | { onSelect: () => void; href?: never }
  | { href: string; newTab?: boolean; onSelect?: never }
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

export type ListPagerProps = Omit<ListSummaryProps, "t"> & {
  hrefFor: (page: number) => `/admin/${string}`;
  t: AdminListText;
};

export type ListSkeletonProps = {
  /** What stands above the filters: four counts or a row of tabs. */
  top?: "cards" | "tabs";
};

export type ListEmptyProps = {
  text: string;
  /** The way back, e.g. a "Clear filters" link. */
  children?: ReactNode;
};
