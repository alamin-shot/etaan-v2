import type { ReactNode } from "react";
import type {
  FieldValues,
  SubmitHandler,
  UseFormReturn,
} from "react-hook-form";
import type { Size } from "@/types/components/ui/shared";
import type { AdminMessages } from "@/types/forms/admin";
import type {
  AdminActionState,
  AdminEditorState,
  FormListState,
} from "@/types/hooks/admin-editor";

/** The texts every editor, dialog and button of the admin shares. */
export type AdminUiText = Pick<AdminMessages, "editor" | "saveBar" | "confirm">;

export type EditorFormProps<V extends FieldValues> = {
  editor: AdminEditorState<V>;
  /** A new item: "Create" shows before anything is typed. */
  isNew?: boolean;
  /** A new item: "Save and add another" too. */
  again?: boolean;
  canSave: boolean;
  /** Something to know before typing. */
  info?: string | null;
  /** Keeps unsaved typing in this tab; never for forms with personal data. */
  draft?: { name: string; version: number };
  ui: AdminUiText;
  children: ReactNode;
};

/** Work from before a reload: `text` says what was found. */
export type DraftNoticeProps = {
  onRestore: () => void;
  onDiscard: () => void;
  t: { text: string; restore: string; discard: string };
};

export type EditorDraftProps = NonNullable<
  EditorFormProps<FieldValues>["draft"]
> & {
  /** A field that must always be today's, such as the stock. */
  leaveOut?: string;
  t: AdminUiText["editor"]["draft"];
};

/** "Move {name} up" and so on. */
export type ListTexts = { up: string; down: string; remove: string };

export type ListItemCardProps = {
  name: string;
  index: number;
  list: FormListState;
  /** It can't be removed, e.g. because it is in use. */
  keep?: boolean;
  t: ListTexts;
  children: ReactNode;
};

export type OrderedListProps<T extends object> = {
  /** The list's place in the form. */
  name: string;
  /** With {n}: "Message {n}". */
  itemName: string;
  max: number;
  add: string;
  empty: () => T;
  t: ListTexts;
  /** The fields of one item; `path` is its place in the form. */
  children: (path: string) => ReactNode;
};

export type SaveNextButtonProps = {
  disabled: boolean;
  size?: Size;
  children: ReactNode;
};

export type FieldCardProps = {
  title: string;
  description?: string;
  children: ReactNode;
};

export type FormDialogProps<V extends FieldValues> = {
  open: boolean;
  onClose: () => void;
  title: string;
  form: UseFormReturn<V>;
  onSubmit: SubmitHandler<V>;
  action: Pick<AdminActionState, "pending" | "error">;
  submit: string;
  danger?: boolean;
  /** "Save and add another" too. */
  again?: boolean;
  ui: AdminUiText;
  children: ReactNode;
};
