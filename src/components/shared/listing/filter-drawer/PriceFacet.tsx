"use client";

import { RangeSlider } from "@/components/ui/slider";
import { usePriceRange } from "@/hooks/listing/use-price-range";
import { formatMoney } from "@/lib/money/format-money";
import type { PriceFacetProps } from "@/types/components/shared/listing-filters";

const POISHA_PER_TAKA = 100;

// A real price range, server-validated (not the reference's broken tag list, §5). Whole taka.
export function PriceFacet({
  facets,
  params,
  update,
  labels,
  locale,
}: PriceFacetProps) {
  const bounds: [number, number] = [
    Math.floor(facets.price.min.amount / POISHA_PER_TAKA),
    Math.ceil(facets.price.max.amount / POISHA_PER_TAKA),
  ];
  const { value, onChange } = usePriceRange(bounds, params, update);
  if (bounds[0] >= bounds[1]) return null;
  return (
    <RangeSlider
      label={labels.facets.price}
      min={bounds[0]}
      max={bounds[1]}
      step={50}
      value={value}
      onChange={onChange}
      formatValue={(taka) => formatMoney(taka * POISHA_PER_TAKA, locale)}
      thumbLabels={{ min: labels.priceMin, max: labels.priceMax }}
    />
  );
}
