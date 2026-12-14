"use client";

import { ProductCard } from "@/components/shared/product-card";
import {
  DEFERRED_CARDS_CLASS,
  LISTING_GRID_CLASSES,
  LISTING_IMAGE_SIZES,
} from "@/constants/catalog/listing-grid";
import { useAddedCards } from "@/hooks/listing/use-added-cards";
import { cn } from "@/lib/cn";
import type { ListingGridProps } from "@/types/components/shared/listing-results";

// The product grid: server-rendered cards (children) first, then pages added by Load more.
export function ListingGrid({
  view,
  locale,
  labels,
  children,
}: ListingGridProps) {
  const added = useAddedCards();
  return (
    <ul
      className={cn(
        "grid gap-x-1.5 gap-y-8",
        DEFERRED_CARDS_CLASS,
        LISTING_GRID_CLASSES[view],
      )}
    >
      {children}
      {added.map((product) => (
        <li key={product.id}>
          <ProductCard
            product={product}
            locale={locale}
            labels={labels}
            sizes={LISTING_IMAGE_SIZES[view]}
            imageOnly={view === "compact"}
          />
        </li>
      ))}
    </ul>
  );
}
