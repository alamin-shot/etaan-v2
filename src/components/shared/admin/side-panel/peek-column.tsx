import type { RowData } from "@tanstack/react-table";

import { PeekButton } from "./PeekButton";
import type { AdminColumn } from "@/types/components/shared/admin-list";
import type {
  PanelText,
  PeekButtonProps,
} from "@/types/components/shared/admin-side-panel";

// The last column of a list with a quick view.
export const peekColumn = <T extends RowData>(
  t: PanelText,
  of: (row: T) => Pick<PeekButtonProps, "id" | "name">,
): AdminColumn<T> => ({
  id: "peek",
  header: t.column,
  align: "end",
  cell: (row) => <PeekButton {...of(row)} t={t} />,
});
