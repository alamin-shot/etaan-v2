import type { SuggestResult } from "@/types/api/search";
import type { ProductCardLabels } from "@/types/components/shared/product-card";
import type { SearchLabels } from "@/types/forms/search";
import type { SuggestionsView } from "@/types/hooks/search";

export type SearchDialogProps = {
  labels: SearchLabels;
  price: ProductCardLabels["price"];
};

export type SearchLauncherProps = SearchDialogProps & {
  /** Words of the header entry (approved header messages). */
  entry: { label: string; placeholder: string };
};

export type SearchSuggestionsProps = SearchDialogProps & {
  suggestions: SuggestionsView;
};

export type SuggestedCategoriesProps = {
  title: string;
  items: SuggestResult["categories"];
};

export type SuggestedProductsProps = {
  title: string;
  items: SuggestResult["products"];
  price: ProductCardLabels["price"];
};
