import type { RowData } from "@tanstack/react-table";
import type { ReactNode } from "react";

import type {
  AdminListText,
  DataTableProps,
  SortDirection,
  TableDensity,
} from "@/types/components/shared/admin-list";
import type { TableRowView } from "@/types/hooks/admin-list";

// The parts of the shared admin table.
export type CardListProps<T extends RowData> = Omit<
  DataTableProps<T>,
  "card"
> & { card: (row: T) => ReactNode };

export type SortButtonProps = {
  id: string;
  header: string;
  sorted?: SortDirection;
  onSort: (id: string) => void;
  "aria-pressed"?: boolean;
  t: AdminListText;
};

export type SortTextProps = Pick<SortButtonProps, "header" | "sorted">;

export type TableFrameProps = {
  caption: string;
  density?: TableDensity;
  className?: string;
  children: ReactNode;
};

export type DataTableBodyProps<T extends RowData> = Omit<
  DataTableProps<T>,
  "rows"
> & { rows: TableRowView<T>[] };

export type SelectBoxProps = {
  label: string;
  checked: boolean;
  disabled?: boolean;
  onChange: () => void;
  /** A row's own box: its row is highlighted while it is ticked. */
  "data-row-tick"?: boolean;
};
