"use client";

import { TextField } from "./TextField";
import { Button } from "@/components/ui/button";
import { DatePicker } from "@/components/ui/date-picker";
import { useFormSelectField } from "@/hooks/form/use-form-select-field";
import type { DateTimeFieldProps } from "@/types/components/shared/form-fields";

// A day and a time of the surrounding <Form> (Bangladesh time). `clear`: the day may be removed.
export function DateTimeField({
  name,
  label,
  hint,
  placeholder,
  timeLabel,
  clear,
  calendar,
}: DateTimeFieldProps) {
  const day = useFormSelectField(`${name}.day`);
  return (
    <div className="flex flex-col items-start gap-2">
      <div className="grid w-full grid-cols-[minmax(0,1fr)_9rem] items-start gap-3">
        <DatePicker
          label={label}
          hint={hint}
          placeholder={placeholder}
          labels={calendar}
          value={day.value || undefined}
          onChange={day.onChange}
          error={day.error}
        />
        <TextField name={`${name}.time`} label={timeLabel} type="time" />
      </div>
      {clear && day.value ? (
        <Button
          type="button"
          size="sm"
          variant="link"
          onClick={() => day.onChange("")}
        >
          {clear}
        </Button>
      ) : null}
    </div>
  );
}
