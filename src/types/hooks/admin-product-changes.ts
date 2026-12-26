import type { UseFormReturn } from "react-hook-form";

import type {
  ChangePreview,
  ProductChangesText,
} from "@/types/admin/product-changes";
import type { AdminUiText } from "@/types/components/shared/admin-editor";
import type { ProductTableRow } from "@/types/components/pages/admin-products";
import type {
  ProductChangeValues,
  QuickEditValues,
} from "@/types/forms/admin-product-changes";
import type { DialogFormState } from "@/types/hooks/admin-dialog";
import type { AdminActionState } from "@/types/hooks/admin-editor";
import type { FilterOption } from "@/types/components/shared/admin-filters";

export type ProductChangeInput = {
  ids: readonly string[];
  onSaved: () => void;
  t: ProductChangesText;
  ui: AdminUiText;
};

export type ProductChangeState = {
  form: UseFormReturn<ProductChangeValues>;
  kind: ProductChangeValues["kind"];
  unit: ProductChangeValues["unit"];
  /** A new collection was made with the ticked products: done. */
  onCollection: (added: FilterOption) => void;
  action: AdminActionState;
  preview: ChangePreview | null;
  /** Asks what would change. */
  show: (values: ProductChangeValues) => void;
  back: () => void;
  save: () => void;
};

export type QuickEditInput = {
  row: ProductTableRow;
  onClose: () => void;
  t: ProductChangesText["quick"];
  ui: AdminUiText;
};

export type QuickEditState = Pick<
  DialogFormState<QuickEditValues>,
  "form" | "onSubmit" | "action"
>;

/** Which row is being changed, and how. */
export type QuickRowState = {
  row: ProductTableRow | null;
  part: "price" | "stock";
  open: (row: ProductTableRow, part: "price" | "stock") => void;
  close: () => void;
};
