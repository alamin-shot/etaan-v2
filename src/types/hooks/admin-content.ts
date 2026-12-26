import type { Editor } from "@tiptap/react";

import type { AdminEditorState } from "@/types/hooks/admin-editor";
import type { PageFormValues } from "@/types/forms/admin-content";

export type TextTool =
  | "paragraph"
  | "heading2"
  | "heading3"
  | "bold"
  | "bullets"
  | "numbers"
  | "undo"
  | "redo";

export type TextToolState = {
  id: TextTool;
  on: boolean;
  disabled: boolean;
  run: () => void;
};

export type TextEditorState = {
  editor: Editor | null;
  error?: string;
};

export type LinkPanelState = {
  open: boolean;
  href: string;
  bad: boolean;
  /** Is there a link, or are words selected to make one? */
  hasLink: boolean;
  canOpen: boolean;
  toggle: () => void;
  setHref: (href: string) => void;
  apply: () => void;
  remove: () => void;
};

export type PageFormState = {
  editor: AdminEditorState<PageFormValues>;
  /** There are unsaved texts from before a reload. */
  hasDraft: boolean;
  restore: () => void;
  forget: () => void;
};
