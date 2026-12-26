"use client";

import { DatePicker } from "@/components/ui/date-picker";
import { useFormSelectField } from "@/hooks/form/use-form-select-field";
import type { DateFieldProps } from "@/types/components/shared/form-fields";

// A day ("YYYY-MM-DD") of the surrounding <Form>.
export function DateField({ name, ...props }: DateFieldProps) {
  const day = useFormSelectField(name);
  return (
    <DatePicker
      {...props}
      value={day.value || undefined}
      onChange={day.onChange}
      error={day.error}
    />
  );
}
