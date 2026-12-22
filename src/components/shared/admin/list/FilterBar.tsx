"use client";

import { FilterControl } from "./FilterControl";
import { Button } from "@/components/ui/button";
import { useListParams } from "@/hooks/admin/common/use-list-params";
import type { FilterBarProps } from "@/types/components/shared/admin-filters";

// Admin list filters (plan 07 §4), all in the URL: a change replaces the URL and goes back to
// page 1 (useListParams). "Clear filters" shows only while one is set.
export function FilterBar({ filters, t }: FilterBarProps) {
  const list = useListParams();
  const names = filters.map((filter) => filter.name);
  const active = names.some((name) => list.value(name) !== "");
  return (
    <div className="grid grid-cols-2 items-end gap-3 sm:flex sm:flex-wrap">
      {filters.map((filter) => (
        <FilterControl
          key={filter.name}
          filter={filter}
          value={list.value(filter.name)}
          onChange={(value) => list.set(filter.name, value)}
          all={t.all}
        />
      ))}
      {active ? (
        <Button variant="ghost" onClick={() => list.clear(names)}>
          {t.clearFilters}
        </Button>
      ) : null}
    </div>
  );
}
