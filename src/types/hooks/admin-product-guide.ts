import type { ProductFormValues } from "@/types/forms/admin-product";
import type { EditorTab } from "@/types/hooks/admin-product-editor";

export type EditorGapField = Extract<
  keyof ProductFormValues,
  | "name"
  | "description"
  | "productType"
  | "categoryId"
  | "colours"
  | "sizes"
  | "price"
  | "photos"
  | "stock"
>;

export type EditorGaps = { save: EditorGapField[]; shop: EditorGapField[] };

export type EditorGuideState = {
  gaps: EditorGaps;
  /** How many fields of this tab are still empty. */
  leftOn: (tab: EditorTab) => number;
  /** To the field: its tab, then the field itself. */
  jump: (field: EditorGapField) => void;
  /** To another tab, at its top. */
  go: (tab: EditorTab) => void;
};
