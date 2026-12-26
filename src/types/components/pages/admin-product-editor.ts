import type { ReactNode } from "react";

import type { QuickAddSetup } from "@/types/admin/quick-add";
import type {
  AdminProductDetail,
  ProductOptions,
} from "@/types/api/admin/products";
import type { ShopHref } from "@/types/components/pages/admin-product-basics";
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

export type EditorHeaderProps = {
  product: AdminProductDetail | null;
  /** Barcode labels are switched on. */
  labels: boolean;
  t: AdminMessages;
};

export type EditorPermissions = {
  edit: boolean;
  create: boolean;
  delete: boolean;
  stock: boolean; // inventory.edit (L2, D-267)
  /** Details, care and model are switched on (D-312). */
  details: boolean;
  /** Drafts can go live by themselves (plan 25 M). */
  planned: boolean;
};

/** What can be added from inside the editor. */
export type ProductAdds = {
  category: QuickAddSetup | null;
  colour: QuickAddSetup | null;
};

export type ProductEditorProps = {
  productId: string | null;
  version: number;
  name: string;
  initial: ProductFormValues;
  options: ProductOptions;
  add: ProductAdds;
  tabs: readonly EditorTab[];
  can: EditorPermissions;
  deletable: boolean;
  shopHref: ShopHref | null;
  history?: ReactNode;
  t: AdminMessages;
};

export type VariantsTabProps = {
  choices: EditorChoices;
  addColour: QuickAddSetup | null;
  t: ProductEditorText;
};

export type ColoursFieldProps = VariantsTabProps;

export type SizesFieldProps = { sizes: string[]; t: ProductEditorText };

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
