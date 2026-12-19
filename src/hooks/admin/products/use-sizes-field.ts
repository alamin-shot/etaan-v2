"use client";

import { useController } from "react-hook-form";

import type { SizesFieldState } from "@/types/hooks/admin-product-editor";

// The ticked sizes of the editor, kept in the size set's order (D-262).
export function useSizesField(allowed: readonly string[]): SizesFieldState {
  const { field, fieldState } = useController({ name: "sizes" });
  const ticked: string[] = Array.isArray(field.value)
    ? field.value.filter((item) => typeof item === "string")
    : [];
  return {
    isOn: (size) => ticked.includes(size),
    toggle: (size) =>
      field.onChange(
        allowed.filter((item) => (item === size) !== ticked.includes(item)),
      ),
    error: fieldState.error?.message,
  };
}
