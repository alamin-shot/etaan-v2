import type { SubmitHandler, UseFormReturn } from "react-hook-form";

import type {
  CategoryEditorText,
  CategoryFormValues,
} from "@/types/forms/admin-category";

export type CategoryEditorInput = {
  path: string | null; // null: a new category
  version: number;
  initial: CategoryFormValues;
  withImage: boolean;
  t: CategoryEditorText;
};

export type CategoryEditorState = {
  form: UseFormReturn<CategoryFormValues>;
  onSubmit: SubmitHandler<CategoryFormValues>;
  notice: string | null;
  stale: boolean;
  reload: () => void;
  dirty: boolean;
  saving: boolean;
  discard: () => void;
};

export type CategoryRowState = {
  move: (direction: "up" | "down") => void;
  moving: boolean;
  askDelete: () => void;
  /** The confirm was opened once: its code is loaded from then on. */
  deleteAsked: boolean;
  deleteOpen: boolean;
  confirmDelete: () => void;
  cancelDelete: () => void;
  deleting: boolean;
  error: string | null;
};
