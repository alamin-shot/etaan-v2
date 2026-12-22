"use client";

import { RadioGroup } from "@/components/ui/radio";
import { useFormSelectField } from "@/hooks/form/use-form-select-field";
import type { RadioGroupFieldProps } from "@/types/components/shared/form-fields";

// One-of choice wired to the surrounding <Form> (e.g. the payment method cards).
export function RadioGroupField({ name, ...props }: RadioGroupFieldProps) {
  const choice = useFormSelectField(name);
  return <RadioGroup {...props} name={name} {...choice} />;
}
