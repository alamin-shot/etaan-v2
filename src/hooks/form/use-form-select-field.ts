"use client";

import { useController } from "react-hook-form";

import type { FormSelectField } from "@/types/components/shared/form-fields";

// A select of the surrounding <Form>: "" in the list ⇄ null in the form when `nullable`.
export function useFormSelectField(
  name: string,
  nullable = false,
): FormSelectField {
  const { field, fieldState } = useController({ name });
  return {
    value: typeof field.value === "string" ? field.value : "",
    onChange: (value) =>
      field.onChange(nullable && value === "" ? null : value),
    error: fieldState.error?.message,
  };
}
