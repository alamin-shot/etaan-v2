import type {
  SubmitErrorHandler,
  SubmitHandler,
  UseFormReturn,
} from "react-hook-form";

import type { EDITOR_TABS } from "@/constants/admin/products";
import type { EditorPermissions } from "@/types/components/pages/admin-product-editor";
import type { ProductOptions } from "@/types/api/admin/products";
import type { FilterOption } from "@/types/components/shared/admin-filters";
import type {
  ProductEditorText,
  ProductFormValues,
} from "@/types/forms/admin-product";

export type EditorTab = (typeof EDITOR_TABS)[number];

export type EditorTabState = {
  tab: EditorTab;
  /** The tab the page opened on. */
  first: EditorTab;
  setTab: (id: string) => void;
};

export type UnsavedGuardState = {
  open: boolean;
  leave: () => void;
  stay: () => void;
};

export type ProductSaveState = {
  onSubmit: SubmitHandler<ProductFormValues>;
  notice: string | null;
  stale: string | null; // why the save stopped and a reload is needed
  reload: () => void;
};

export type ProductActionsState = {
  duplicate: () => void;
  duplicating: boolean;
  askDelete: () => void;
  deleteOpen: boolean;
  confirmDelete: () => void;
  cancelDelete: () => void;
  deleting: boolean;
  error: string | null;
};

export type EditorChoices = {
  sizes: string[];
  slug: string;
  chosenColours: FilterOption[];
  chosenSizes: string[];
  isJuniors: boolean;
  colours: ProductOptions["colours"];
  // Where a saved SKU's stock sits in the form (-1: new, not saved yet), L2.
  stockIndex: (colour: string, size: string) => number;
};

export type ColoursFieldState = {
  chosen: ProductOptions["colours"];
  available: FilterOption[];
  full: boolean;
  add: (code: string) => void;
  move: (index: number, step: -1 | 1) => void;
  remove: (index: number) => void;
  error?: string;
};

export type SizesFieldState = {
  isOn: (size: string) => boolean;
  toggle: (size: string) => void;
  error?: string;
};

export type ProductEditorInput = {
  productId: string | null;
  version: number;
  initial: ProductFormValues;
  options: ProductOptions;
  tabs: readonly EditorTab[];
  can: EditorPermissions;
  t: ProductEditorText;
};

export type ProductEditorState = {
  form: UseFormReturn<ProductFormValues>;
  onInvalid: SubmitErrorHandler<ProductFormValues>;
  tab: EditorTabState;
  save: ProductSaveState;
  actions: ProductActionsState;
  guard: UnsavedGuardState;
  choices: EditorChoices;
  dirty: boolean;
  saving: boolean;
  /** Back to the last saved values. */
  discard: () => void;
};
