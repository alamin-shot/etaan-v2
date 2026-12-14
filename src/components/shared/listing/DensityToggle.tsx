"use client";

import { Icon } from "@/components/ui/icon";
import { IconButton } from "@/components/ui/icon-button";
import { LISTING_VIEWS } from "@/constants/catalog/listing";
import { useListingNavigation } from "@/hooks/listing/use-listing-navigation";
import type { DensityToggleProps } from "@/types/components/shared/listing-filters";

const ICONS = {
  large: "view-large",
  default: "view-grid",
  compact: "view-compact",
} as const;

// Grid density (reference §17.1). Ours keeps the choice in `?view=` so refresh and back restore it
// (D-169 A-5); the current one has aria-pressed and a bold outline.
export function DensityToggle({ defaultSort, labels }: DensityToggleProps) {
  const { params, setView } = useListingNavigation(defaultSort);
  return (
    <div role="group" aria-label={labels.gridView} className="flex">
      {LISTING_VIEWS.map((view) => (
        <IconButton
          key={view}
          label={labels.views[view]}
          icon={<Icon name={ICONS[view]} />}
          variant="ghost"
          size="sm"
          aria-pressed={params.view === view}
          className="aria-pressed:outline-2 aria-pressed:-outline-offset-2 aria-pressed:outline-fg"
          onClick={() => setView(view)}
        />
      ))}
    </div>
  );
}
