"use client";

import { useFormContext } from "react-hook-form";

import type { FilterOption } from "@/types/components/shared/admin-filters";

// "Choose a page" fills in the address, and the text while it is still empty.
export function useLinkTarget(path: string, targets: readonly FilterOption[]) {
  const { getValues, setValue } = useFormContext();
  const options = { shouldDirty: true, shouldValidate: true };
  return (href: string) => {
    setValue(`${path}.href`, href, options);
    const label = targets.find(({ value }) => value === href)?.label;
    if (label && !getValues(`${path}.label`))
      setValue(`${path}.label`, label.split(" / ").at(-1), options);
  };
}
