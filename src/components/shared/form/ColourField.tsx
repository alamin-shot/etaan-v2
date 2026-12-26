"use client";

import { Input } from "@/components/ui/input";
import { useColourField } from "@/hooks/form/use-colour-field";
import type { ColourFieldProps } from "@/types/components/shared/form-fields";

// A colour of the surrounding <Form>: the browser's colour picker, or its code typed in.
export function ColourField({ name, label }: ColourFieldProps) {
  const { field, picked, pick, error } = useColourField(name);
  return (
    <div className="flex items-end gap-2">
      <input
        type="color"
        aria-label={label}
        value={picked}
        onChange={(event) => pick(event.target.value)}
        className="h-11 w-12 shrink-0 cursor-pointer rounded-control border border-border-strong bg-bg p-1 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-focus"
      />
      <Input
        {...field}
        label={label}
        maxLength={7}
        autoComplete="off"
        spellCheck={false}
        error={error}
        className="flex-1"
      />
    </div>
  );
}
