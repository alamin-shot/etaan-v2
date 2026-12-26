import { FilterControl } from "./FilterControl";
import type { FilterFieldsProps } from "@/types/components/shared/admin-filters";

// A row of filters (two columns on a phone); what stands behind them comes as children.
export function FilterFields({
  filters,
  list,
  all,
  children,
}: FilterFieldsProps) {
  return (
    <div className="grid grid-cols-2 items-end gap-3 sm:flex sm:flex-wrap">
      {filters.map((filter) => (
        <FilterControl
          key={filter.name}
          filter={filter}
          value={list.value(filter.name)}
          onChange={(value) => list.set(filter.name, value)}
          all={all}
        />
      ))}
      {children}
    </div>
  );
}
