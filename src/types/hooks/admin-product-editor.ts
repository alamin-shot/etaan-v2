import type {
  SubmitErrorHandler,
  SubmitHandler,
  UseFormReturn,
} from "react-hook-form";

import type { EDITOR_TABS } from "@/constants/admin/products";
import type { ProductOptions } from "@/types/api/admin/products";
import type { FilterOption } from "@/types/components/shared/admin-filters";
import type {
  ProductEditorText,
  ProductFormValues,
} from "@/types/forms/admin-product";

export type EditorTab = (typeof EDITOR_TABS)[number];

export type EditorTabState = { tab: EditorTab; setTab: (id: string) => void };

export type UnsavedGuardState = {
  open: boolean;
  leave: () => void;
  stay: () => void;
};

export type ProductSaveState = {
  onSubmit: SubmitHandler<ProductFormValues>;
  notice: string | null;
  stale: boolean;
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
  seoTitleCount: number;
  colours: ProductOptions["colours"];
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
};
