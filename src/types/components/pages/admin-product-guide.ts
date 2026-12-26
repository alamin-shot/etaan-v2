import type { ProductEditorText } from "@/types/forms/admin-product";
import type { EditorTab } from "@/types/hooks/admin-product-editor";
import type {
  EditorGapField,
  EditorGuideState,
} from "@/types/hooks/admin-product-guide";

export type GapListProps = {
  title: string;
  fields: readonly EditorGapField[];
  onPick: (field: EditorGapField) => void;
  t: ProductEditorText;
};

export type EditorGuideProps = {
  guide: EditorGuideState;
  isNew: boolean;
  t: ProductEditorText;
};

export type EditorStepsProps = {
  tab: EditorTab;
  tabs: readonly EditorTab[];
  onGo: (tab: EditorTab) => void;
  t: ProductEditorText;
};
