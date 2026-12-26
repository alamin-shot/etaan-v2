import type {
  BinItem,
  BinList,
  BinQuery,
  ToolsText,
} from "@/types/admin/items";
import type { AdminMessages } from "@/types/forms/admin";

export type BinTableProps = {
  list: BinList;
  query: BinQuery;
  admin: AdminMessages;
  t: ToolsText;
};

export type RestoreButtonProps = {
  item: Pick<BinItem, "kind" | "id" | "name">;
  t: ToolsText;
};
