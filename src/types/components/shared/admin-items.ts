import type { ReactNode } from "react";
import type { RowData } from "@tanstack/react-table";

import type { ItemAction, ItemKind, ItemsText } from "@/types/admin/items";
import type { ListPrefs, ListTools } from "@/types/admin/list-tools";
import type { BinConfirmState } from "@/types/hooks/admin-items";
import type { AdminUiText } from "@/types/components/shared/admin-editor";
import type {
  AdminColumn,
  AdminListText,
  ListSummaryProps,
} from "@/types/components/shared/admin-list";

/** What the row menu needs to know of a row. */
export type ItemRow = {
  id: string;
  name: string;
  /** Has a page of its own to open. */
  opens?: boolean;
  /** On or off; leave out for things without a switch. */
  active?: boolean;
};

export type ItemMenuProps = {
  kind: ItemKind;
  row: ItemRow;
  actions: readonly ItemAction[];
  t: ItemsText;
};

export type RowTickProps = { id: string; label: string };
export type TickAllProps = { ids: readonly string[]; label: string };

export type ItemsBarProps = {
  kind: ItemKind;
  actions: readonly ItemAction[];
  /** The list's filters: another view starts with nothing ticked. */
  search: string;
  list: AdminListText;
  t: ItemsText;
};

export type BinConfirmProps = {
  confirm: BinConfirmState;
  count: number;
  pending: boolean;
  t: ItemsText;
};

export type ItemProblemsProps = { t: ItemsText };

export type SortLinkProps = {
  id: string;
  header: string;
  tools: ListTools;
  t: AdminListText;
  "aria-current"?: "true";
};

export type ListSettingsProps = {
  list: ListTools["list"];
  prefs: ListPrefs;
  columns: readonly { id: string; label: string }[];
  t: ListTools["t"]["list"];
  ui: AdminUiText;
};

export type ListToolbarProps = {
  tools: ListTools;
  columns: ListSettingsProps["columns"];
  pages?: Omit<ListSummaryProps, "t">;
  t: AdminListText;
};

export type ListTopProps<T extends RowData> = {
  tools: ListTools | null;
  columns: readonly AdminColumn<T>[];
  pages?: ListToolbarProps["pages"];
  t: AdminListText;
};

/** The parts of AdminList that the tools of plan 26 change. */
export type ToolColumnsInput<T extends RowData> = {
  tools: ListTools;
  columns: readonly AdminColumn<T>[];
  rows: readonly T[];
  rowId: (row: T) => string;
  rowName: (row: T) => string;
  /** Leave out for a list whose rows have no menu. */
  item?: (row: T) => Pick<ItemRow, "opens" | "active">;
  t: AdminListText;
};

export type ToolCardProps<T extends RowData> = Omit<
  ToolColumnsInput<T>,
  "columns" | "rows"
> & { row: T; children: ReactNode };
