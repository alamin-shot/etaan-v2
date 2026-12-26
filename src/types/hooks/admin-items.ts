import type { ItemAction, ItemProblems } from "@/types/admin/items";
import type { BulkSelectionState } from "@/types/hooks/admin-list";
import type { DropdownItem } from "@/types/components/ui/menu";
import type { RowMenuState } from "@/types/hooks/menu";
import type { BulkAction } from "@/types/components/shared/admin-list";

export type ItemActionsState = {
  pending: boolean;
  run: (action: ItemAction, ids: readonly string[]) => void;
};

export type ItemMenuState = {
  menu: RowMenuState<string>;
  pending: boolean;
  items: readonly DropdownItem[];
  choose: (id: string) => void;
};

/** "Delete 3 entries?" */
export type BinConfirmState = {
  open: boolean;
  accept: () => void;
  cancel: () => void;
};

export type ItemsBarState = {
  selection: BulkSelectionState;
  buttons: readonly BulkAction[];
  confirm: BinConfirmState;
  pending: boolean;
};

export type ItemProblemsState = {
  problems: ItemProblems | null;
  close: () => void;
};
