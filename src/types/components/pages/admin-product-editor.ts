import type { ReactNode } from "react";

import type {
  AdminProductDetail,
  ProductOptions,
} from "@/types/api/admin/products";
import type { AdminMessages } from "@/types/forms/admin";
import type {
  ProductEditorText,
  ProductFormValues,
} from "@/types/forms/admin-product";
import type {
  EditorChoices,
  EditorTab,
  ProductActionsState,
  ProductEditorState,
  UnsavedGuardState,
} from "@/types/hooks/admin-product-editor";

export type ProductEditorViewProps = { params?: Promise<{ id: string }> };

export type EditorHeaderProps = {
  product: AdminProductDetail | null;
  t: AdminMessages;
};

export type EditorPermissions = {
  edit: boolean;
  create: boolean;
  delete: boolean;
  stock: boolean; // inventory.edit (L2, D-267)
};

export type ProductEditorProps = {
  productId: string | null;
  version: number;
  name: string;
  initial: ProductFormValues;
  options: ProductOptions;
  tabs: readonly EditorTab[];
  can: EditorPermissions;
  deletable: boolean;
  history?: ReactNode;
  t: AdminMessages;
};

export type BasicsTabProps = {
  options: ProductOptions;
  choices: EditorChoices;
  t: AdminMessages;
};

export type VariantsTabProps = {
  choices: EditorChoices;
  t: ProductEditorText;
};

export type ColoursFieldProps = {
  choices: EditorChoices;
  t: ProductEditorText;
};

export type SizesFieldProps = { sizes: string[]; t: ProductEditorText };

export type SkuGridProps = {
  productId: string | null;
  colours: EditorChoices["chosenColours"];
  sizes: string[];
  stockIndex: EditorChoices["stockIndex"];
  t: ProductEditorText;
};

export type EditorActionsProps = {
  can: EditorPermissions;
  deletable: boolean;
  dirty: boolean;
  actions: ProductActionsState;
  t: ProductEditorText;
};

export type EditorFooterProps = {
  isNew: boolean;
  canSave: boolean;
  can: EditorPermissions;
  deletable: boolean;
  editor: ProductEditorState;
  t: AdminMessages;
};

export type EditorDialogsProps = {
  name: string;
  guard: UnsavedGuardState;
  actions: ProductActionsState;
  t: AdminMessages;
};
