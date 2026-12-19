"use client";

import { Select } from "@/components/ui/select";
import { useFormSelectField } from "@/hooks/form/use-form-select-field";
import type { SelectFieldProps } from "@/types/components/shared/form-fields";

// The custom Select wired to the surrounding <Form>.
export function SelectField({ name, nullable, ...props }: SelectFieldProps) {
  const select = useFormSelectField(name, nullable);
  return <Select {...props} name={name} {...select} />;
}
