"use client";

import { FilterFields } from "./FilterFields";
import { MoreFilters } from "./MoreFilters";
import { Button } from "@/components/ui/button";
import { useListParams } from "@/hooks/admin/common/use-list-params";
import type { FilterBarProps } from "@/types/components/shared/admin-filters";

// Admin list filters (plan 07 §4), all in the URL: a change replaces the URL and goes back to
// page 1 (useListParams). `more` waits behind "More filters". "Clear filters" shows only while one
// is set.
export function FilterBar({ filters, more, t }: FilterBarProps) {
  const list = useListParams();
  const names = [...filters, ...(more ?? [])].map((filter) => filter.name);
  const active = names.some((name) => list.value(name) !== "");
  const clear = active ? (
    <Button variant="ghost" onClick={() => list.clear(names)}>
      {t.clearFilters}
    </Button>
  ) : null;
  if (!more) {
    return (
      <FilterFields filters={filters} list={list} all={t.all}>
        {clear}
      </FilterFields>
    );
  }
  return (
    <MoreFilters filters={filters} more={more} list={list} t={t}>
      {clear}
    </MoreFilters>
  );
}
