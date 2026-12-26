import type { QuickAddSetup } from "@/types/admin/quick-add";
import type {
  ProductSaveState,
  EditorChoices,
} from "@/types/hooks/admin-product-editor";
import type { ProductEditorText } from "@/types/forms/admin-product";

export type VariantsPanelProps = {
  productId: string | null;
  choices: EditorChoices;
  addColour: QuickAddSetup | null;
  readOnly: boolean;
  stockEditable: boolean;
  t: ProductEditorText;
};

export type SaveAlertsProps = {
  save: Pick<ProductSaveState, "stale" | "notice" | "reload">;
  errors: (string | null | undefined)[];
  reloadLabel: string;
};
