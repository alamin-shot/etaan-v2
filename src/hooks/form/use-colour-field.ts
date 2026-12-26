"use client";

import { useFormContext, useWatch } from "react-hook-form";

import { useFormField } from "@/hooks/form/use-form-field";

// One "#rrggbb" field with two ways in: the picker and the text.
export function useColourField(name: string) {
  const { setValue } = useFormContext();
  const text: unknown = useWatch({ name });
  const known = typeof text === "string" && /^#[0-9a-f]{6}$/i.test(text);
  return {
    ...useFormField(name),
    picked: known ? text : "#000000",
    pick: (colour: string) =>
      setValue(name, colour, { shouldDirty: true, shouldValidate: true }),
  };
}
