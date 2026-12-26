import { LazyDatePicker } from "./LazyDatePicker";
import { SearchFilter } from "./SearchFilter";
import { Select } from "@/components/ui/select";
import type { FilterControlProps } from "@/types/components/shared/admin-filters";

const SIZE = "w-full sm:w-auto sm:min-w-32 sm:flex-1";

// One filter of the bar: text search, a choice or a date.
export function FilterControl({
  filter,
  value,
  onChange,
  all,
}: FilterControlProps) {
  const { name, label } = filter;
  if (filter.kind === "search") {
    return (
      <SearchFilter
        name={name}
        label={label}
        initial={value}
        onCommit={onChange}
      />
    );
  }
  if (filter.kind === "date") {
    return (
      <LazyDatePicker
        label={label}
        placeholder={filter.placeholder}
        labels={filter.labels}
        value={value || undefined}
        onChange={onChange}
        className={SIZE}
      />
    );
  }
  return (
    <Select
      name={name}
      label={label}
      placeholder={filter.none ?? all}
      options={[{ value: "", label: filter.none ?? all }, ...filter.options]}
      value={value}
      onChange={onChange}
      className={SIZE}
    />
  );
}
