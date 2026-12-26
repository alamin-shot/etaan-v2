"use client";

import { Icon } from "@/components/ui/icon";
import { Input } from "@/components/ui/input";
import { useListSearch } from "@/hooks/admin/common/use-list-search";
import type { SearchFilterProps } from "@/types/components/shared/admin-filters";

// The list's text search: typed text shows at once, the URL follows after a pause.
export function SearchFilter({
  name,
  label,
  initial,
  onCommit,
}: SearchFilterProps) {
  const search = useListSearch(initial, onCommit);
  return (
    <Input
      type="search"
      name={name}
      label={label}
      value={search.text}
      onChange={search.onChange}
      prefix={<Icon name="search" size={20} />}
      autoComplete="off"
      aria-keyshortcuts="/"
      className="col-span-2 w-full sm:w-64"
    />
  );
}
