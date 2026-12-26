import type { ReactNode } from "react";

import type { ToolsText } from "@/types/admin/items";
import type { AdminMessages } from "@/types/forms/admin";

export type PanelText = ToolsText["panel"];

export type SidePanelProps = {
  title: string;
  /** The rows of the list, for next and previous. */
  ids: readonly string[];
  t: PanelText;
  /** The content, drawn on the server; none: the panel is closed. */
  children: ReactNode;
};

export type PeekButtonProps = { id: string; name: string; t: PanelText };

export type PanelContentProps = {
  id: string;
  admin: AdminMessages;
  t: PanelText;
};

export type PanelFrameProps = SidePanelProps & {
  /** ?panel=…; null: closed. */
  id: string | null;
};
