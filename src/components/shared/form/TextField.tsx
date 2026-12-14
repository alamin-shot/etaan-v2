"use client";

import { Input } from "@/components/ui/input";
import { useFormField } from "@/hooks/form/use-form-field";
import type { TextFieldProps } from "@/types/components/shared/form";

// Text-like field (text, email, tel, password…) wired to the surrounding <Form>.
export function TextField({ name, ...props }: TextFieldProps) {
  const { field, error } = useFormField(name);
  return <Input {...props} {...field} error={error} />;
}
