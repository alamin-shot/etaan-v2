import type { ListView, ViewList } from "@/types/admin/workspace";
import type { ToolsText } from "@/types/admin/items";
import type { AdminUiText } from "@/types/components/shared/admin-editor";

export type SavedViewLink = {
  name: string;
  href: `/admin/${string}`;
  current: boolean;
};

export type SavedViewProps = {
  view: SavedViewLink;
  onRemove: (name: string) => void;
  /** "Remove {name}". */
  removeLabel: string;
};

export type ListViewsProps = {
  list: ViewList;
  /** Saved with the account; null: that part is off. */
  views: ListView[] | null;
  t: ToolsText["views"];
  ui: AdminUiText;
};
