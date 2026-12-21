"use client";

import { SearchFilter } from "./SearchFilter";
import { Button } from "@/components/ui/button";
import { Select } from "@/components/ui/select";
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
      {filters.map((filter) =>
        filter.kind === "search" ? (
          <SearchFilter
            key={filter.name}
            name={filter.name}
            label={filter.label}
            initial={list.value(filter.name)}
            onCommit={(value) => list.set(filter.name, value)}
          />
        ) : (
          <Select
            key={filter.name}
            name={filter.name}
            label={filter.label}
            placeholder={t.all}
            options={[{ value: "", label: t.all }, ...filter.options]}
            value={list.value(filter.name)}
            onChange={(value) => list.set(filter.name, value)}
            className="w-full sm:w-auto sm:min-w-32 sm:flex-1"
          />
        ),
      )}
      {active ? (
        <Button variant="ghost" onClick={() => list.clear(names)}>
          {t.clearFilters}
        </Button>
      ) : null}
    </div>
  );
}
