"use client";

import { Checkbox } from "@/components/ui/checkbox";
import { useFormField } from "@/hooks/form/use-form-field";
import type { CheckboxFieldProps } from "@/types/components/shared/form";

// Checkbox wired to the surrounding <Form> (boolean value), e.g. "Keep me signed in", terms.
export function CheckboxField({ name, label, className }: CheckboxFieldProps) {
  const { field, error } = useFormField(name);
  return (
    <Checkbox {...field} label={label} error={error} className={className} />
  );
}
