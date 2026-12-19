"use client";

import { useController } from "react-hook-form";

import type { FormTextareaField } from "@/types/components/shared/form-fields";

// A controlled textarea of the surrounding <Form> (the counter needs the live value).
export function useFormTextareaField(name: string): FormTextareaField {
  const { field, fieldState } = useController({ name });
  return {
    name: field.name,
    value: typeof field.value === "string" ? field.value : "",
    onChange: field.onChange,
    onBlur: field.onBlur,
    error: fieldState.error?.message,
  };
}
