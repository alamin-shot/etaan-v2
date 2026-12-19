"use client";

import { Textarea } from "@/components/ui/textarea";
import { useFormTextareaField } from "@/hooks/form/use-form-textarea-field";
import type { TextareaFieldProps } from "@/types/components/shared/form-fields";

// Multi-line text wired to the surrounding <Form>, with an optional "used / max" counter.
export function TextareaField({ name, ...props }: TextareaFieldProps) {
  const field = useFormTextareaField(name);
  return <Textarea {...props} {...field} />;
}
