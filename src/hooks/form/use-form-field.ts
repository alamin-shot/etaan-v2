"use client";

import { useFormContext } from "react-hook-form";

import type { FormField } from "@/types/components/shared/form";

// Registers one field of the surrounding <Form> and returns its error text.
export function useFormField(name: string): FormField {
  const { register, getFieldState, formState } = useFormContext();
  const { error } = getFieldState(name, formState);
  return { field: register(name), error: error?.message };
}
