import type { ReactNode } from "react";

import { FacetPanel } from "./FacetPanel";
import { FacetValues } from "./FacetValues";
import { PriceFacet } from "./PriceFacet";
import { Switch } from "@/components/ui/switch";
import { LISTING_FACET_KEYS } from "@/constants/catalog/listing";
import type { FilterFacetsProps } from "@/types/components/shared/listing-filters";

// The facet rows in the reference order, then availability and sort (sort lives in the drawer,
// reference §5). With one row open, the others are hidden (drill-in).
export function FilterFacets({
  facets,
  filters,
  labels,
  locale,
  sorts,
}: FilterFacetsProps) {
  const { params, openFacet, setOpenFacet } = filters;
  const row = (id: string, title: string, content: ReactNode) =>
    openFacet === null || openFacet === id ? (
      <FacetPanel
        key={id}
        title={title}
        open={openFacet === id}
        onToggle={() => setOpenFacet(openFacet === id ? null : id)}
      >
        {content}
      </FacetPanel>
    ) : null;
  const sortValues = sorts.map((sort) => ({
    code: sort,
    label: labels.sorts[sort],
  }));
  return (
    <div className="flex flex-col">
      {LISTING_FACET_KEYS.map((key) =>
        facets[key].length > 0
          ? row(
              key,
              labels.facets[key],
              <FacetValues
                values={facets[key]}
                selected={params[key]}
                onToggle={(code) => filters.toggle(key, code)}
              />,
            )
          : null,
      )}
      {row(
        "price",
        labels.facets.price,
        <PriceFacet
          facets={facets}
          params={params}
          update={filters.update}
          labels={labels}
          locale={locale}
        />,
      )}
      {row(
        "availability",
        labels.facets.availability,
        <Switch
          label={labels.inStockOnly}
          checked={params.inStock}
          onChange={(event) => filters.setInStock(event.target.checked)}
        />,
      )}
      {row(
        "sort",
        labels.sort,
        <FacetValues
          values={sortValues}
          selected={[params.sort]}
          onToggle={(code) => {
            const sort = sorts.find((value) => value === code);
            if (sort) filters.setSort(sort);
          }}
        />,
      )}
    </div>
  );
}
