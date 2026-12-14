"use client";

import { FilterFacets } from "./FilterFacets";
import { Button } from "@/components/ui/button";
import { Drawer } from "@/components/ui/drawer";
import { Icon } from "@/components/ui/icon";
import { useFilters } from "@/hooks/listing/use-filters";
import { formatNumber } from "@/lib/text/format-number";
import type { FilterDrawerProps } from "@/types/components/shared/listing-filters";

// Filter icon → right drawer (reference §5, §17.5) with sticky Apply / Clear all. Values apply at
// once (the grid behind updates); Apply just closes. No chips on the listing (D-169 A-1).
export function FilterDrawer(props: FilterDrawerProps) {
  const filters = useFilters(props.defaultSort);
  const { labels, locale } = props;
  const count = filters.activeCount;
  return (
    <>
      <button
        type="button"
        aria-haspopup="dialog"
        onClick={filters.drawer.onOpen}
        className="flex min-h-11 items-center gap-2 px-2 text-sm caps"
      >
        <Icon name="filter" size={20} />
        <span>{labels.filter}</span>
        {count > 0 ? (
          <span className="font-bold tabular-nums">
            ({formatNumber(count, locale)})
          </span>
        ) : null}
      </button>
      <Drawer
        open={filters.drawer.open}
        onClose={filters.drawer.onClose}
        title={labels.filter}
        closeLabel={labels.close}
        side="right"
        footer={
          <div className="grid grid-cols-2 gap-3">
            <Button
              onClick={filters.drawer.onClose}
              loading={filters.pending}
              loadingLabel={labels.loading}
            >
              {labels.apply}
            </Button>
            <Button
              variant="outline"
              onClick={filters.clearAll}
              disabled={count === 0}
            >
              {labels.clearAll}
            </Button>
          </div>
        }
      >
        <FilterFacets {...props} filters={filters} />
      </Drawer>
    </>
  );
}
