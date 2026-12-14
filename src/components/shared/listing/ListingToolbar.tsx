import { Suspense } from "react";

import { DensityToggle } from "./DensityToggle";
import { FilterDrawer } from "./filter-drawer";
import type { ListingToolbarProps } from "@/types/components/shared/listing";

// Density + filter (reference §4). Both read the URL in the browser (useSearchParams), so they sit in
// their own Suspense boundary; the placeholder keeps the row height (no layout shift).
export function ListingToolbar(props: ListingToolbarProps) {
  return (
    <Suspense
      fallback={<div className="ml-auto h-11 w-56" aria-hidden="true" />}
    >
      <div className="ml-auto flex shrink-0 items-center gap-1">
        <DensityToggle defaultSort={props.defaultSort} labels={props.labels} />
        <FilterDrawer {...props} />
      </div>
    </Suspense>
  );
}
