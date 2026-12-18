import type { RowData } from "@tanstack/react-table";
import type { ChangeEvent, ReactNode } from "react";

import type { ListSort } from "@/types/components/shared/admin-list";
import type { PermissionCode } from "@/types/admin/staff";

export type ListParamsState = {
  pending: boolean;
  sort: ListSort | undefined;
  value: (name: string) => string;
  set: (name: string, value: string) => void;
  toggleSort: (id: string) => void;
  clear: (names: readonly string[]) => void;
};

export type BulkSelectionState = {
  selected: ReadonlySet<string>;
  count: number;
  toggle: (id: string) => void;
  toggleAll: (ids: string[]) => void;
  clear: () => void;
};

export type ListSearchState = {
  text: string;
  onChange: (event: ChangeEvent<HTMLInputElement>) => void;
};

export type ConfirmTextState = {
  typed: string;
  setTyped: (value: string) => void;
  allowed: boolean;
};

export type MoneyInputState = {
  text: string;
  onChange: (event: ChangeEvent<HTMLInputElement>) => void;
  onBlur: () => void;
};

export type TableRowView<T extends RowData> = {
  id: string;
  original: T;
  cells: { id: string; content: ReactNode }[];
};

export type HasPermission = (code: PermissionCode) => boolean;
