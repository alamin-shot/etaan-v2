import type { ReactNode } from "react";

import type { Facets } from "@/types/api/catalog";
import type {
  ListingLabels,
  ListingScope,
  ListingToolbarViewProps,
} from "@/types/components/shared/listing";
import type { FiltersApi } from "@/types/hooks/listing";
import type { Locale } from "@/types/i18n/locale";
import type { ListingParams } from "@/types/params/listing";

// Props of the density toggle and the filter drawer parts (split from listing.ts, 100-line rule).

export type DensityToggleProps = Pick<ListingScope, "defaultSort"> & {
  labels: Pick<ListingLabels, "gridView" | "views">;
};

export type FilterDrawerProps = ListingToolbarViewProps;

export type FacetPanelProps = {
  title: string;
  open: boolean;
  onToggle: () => void;
  children: ReactNode;
};

export type FacetValuesProps = {
  values: readonly { code: string; label: string; swatch?: string }[];
  selected: readonly string[];
  onToggle: (code: string) => void;
};

export type PriceFacetProps = {
  facets: Facets;
  params: ListingParams;
  update: (changes: Partial<ListingParams>) => void;
  labels: Pick<ListingLabels, "priceMin" | "priceMax" | "facets">;
  locale: Locale;
};

export type FilterFacetsProps = FilterDrawerProps & {
  filters: FiltersApi;
};
