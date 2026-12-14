import { useId } from "react";

import { FieldShell } from "@/components/ui/field";
import {
  controlBoxClasses,
  controlErrorClasses,
  controlInnerClasses,
} from "@/components/ui/field/control-classes";
import { describedBy } from "@/lib/a11y/field-ids";
import { cn } from "@/lib/cn";
import type { TextareaProps } from "@/types/components/ui/field";

export function Textarea({
  id,
  label,
  hint,
  error,
  hideLabel,
  showCounter = false,
  rows = 4,
  maxLength,
  value,
  required,
  className,
  ...textareaProps
}: TextareaProps) {
  const autoId = useId();
  const textareaId = id ?? autoId;
  const count = typeof value === "string" ? value.length : undefined;

  return (
    <FieldShell
      id={textareaId}
      label={label}
      hint={hint}
      error={error}
      hideLabel={hideLabel}
      required={required}
      className={className}
    >
      <div
        className={cn(controlBoxClasses, "p-3", error && controlErrorClasses)}
      >
        <textarea
          id={textareaId}
          rows={rows}
          maxLength={maxLength}
          value={value}
          required={required}
          aria-invalid={error ? true : undefined}
          aria-describedby={describedBy(textareaId, hint, error)}
          className={cn(controlInnerClasses, "resize-y")}
          {...textareaProps}
        />
      </div>
      {showCounter && maxLength !== undefined && count !== undefined ? (
        <p className="self-end text-xs text-fg-muted tabular-nums">
          {count} / {maxLength}
        </p>
      ) : null}
    </FieldShell>
  );
}
