"use client";

import { useController, useFormContext } from "react-hook-form";

import { PRODUCT_LIMITS } from "@/constants/admin/products";
import type { ProductOptions } from "@/types/api/admin/products";
import type { ProductFormValues } from "@/types/forms/admin-product";
import type { ColoursFieldState } from "@/types/hooks/admin-product-editor";

const codesOf = (value: unknown) =>
  Array.isArray(value) ? value.filter((item) => typeof item === "string") : [];

// The ordered colour list of the editor (D-262): add from the palette, move, remove; 1–6.
export function useColoursField(
  palette: ProductOptions["colours"],
): ColoursFieldState {
  const { field, fieldState } = useController({ name: "colours" });
  const { getValues, setValue } = useFormContext<ProductFormValues>();
  const codes = codesOf(field.value);
  const set = (next: string[]) => field.onChange(next);
  return {
    chosen: codes.flatMap((code) => palette.filter((c) => c.value === code)),
    available: palette.filter((c) => !codes.includes(c.value)),
    full: codes.length >= PRODUCT_LIMITS.colours,
    add: (code) => {
      if (code && !codes.includes(code)) set([...codes, code]);
    },
    move: (index, step) => {
      const next = [...codes];
      const [item] = next.splice(index, 1);
      if (item !== undefined) next.splice(index + step, 0, item);
      set(next);
    },
    // A removed colour takes its photos with it (L1): nothing hidden is left to check or save.
    remove: (index) => {
      const gone = codes[index];
      set(codes.filter((_, i) => i !== index));
      const photos = getValues("photos").filter((p) => p.colour !== gone);
      setValue("photos", photos, { shouldDirty: true });
    },
    error: fieldState.error?.message,
  };
}
