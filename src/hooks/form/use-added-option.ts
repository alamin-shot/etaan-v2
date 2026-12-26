"use client";

import { useState } from "react";
import { useFormContext } from "react-hook-form";

import type { FilterOption } from "@/types/components/shared/admin-filters";

// The options of a select, plus one that was just added: it is chosen at once, before the page has
// loaded the new list.
export function useAddedOption(name: string, options: readonly FilterOption[]) {
  const { setValue } = useFormContext();
  const [added, setAdded] = useState<FilterOption[]>([]);
  const known = new Set(options.map(({ value }) => value));
  return {
    options: [...options, ...added.filter(({ value }) => !known.has(value))],
    choose: (option: FilterOption) => {
      setAdded((all) => [...all, option]);
      setValue(name, option.value, { shouldDirty: true, shouldValidate: true });
    },
  };
}
