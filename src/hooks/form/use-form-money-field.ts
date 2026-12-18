"use client";

import { useController } from "react-hook-form";

import type { FormMoneyField } from "@/types/components/shared/form";

// A poisha number field of the surrounding <Form> (null when empty) and its error text.
export function useFormMoneyField(name: string): FormMoneyField {
  const { field, fieldState } = useController({ name });
  return {
    name: field.name,
    value: typeof field.value === "number" ? field.value : null,
    onChange: field.onChange,
    onBlur: field.onBlur,
    error: fieldState.error?.message,
  };
}
