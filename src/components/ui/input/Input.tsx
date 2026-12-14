import { useId } from "react";

import { FieldShell } from "@/components/ui/field";
import {
  controlBoxClasses,
  controlErrorClasses,
  controlInnerClasses,
  controlSizeClasses,
} from "@/components/ui/field/control-classes";
import { describedBy } from "@/lib/a11y/field-ids";
import { cn } from "@/lib/cn";
import type { InputProps } from "@/types/components/ui/field";

// Text input with label, hint, error and optional prefix/suffix. Works with react-hook-form register().
export function Input({
  id,
  label,
  hint,
  error,
  hideLabel,
  prefix,
  suffix,
  size = "md",
  className,
  required,
  ...inputProps
}: InputProps) {
  const autoId = useId();
  const inputId = id ?? autoId;

  return (
    <FieldShell
      id={inputId}
      label={label}
      hint={hint}
      error={error}
      hideLabel={hideLabel}
      required={required}
      className={className}
    >
      <div
        className={cn(
          controlBoxClasses,
          controlSizeClasses[size],
          error && controlErrorClasses,
        )}
      >
        {prefix ? (
          <span className="text-sm text-fg-muted">{prefix}</span>
        ) : null}
        <input
          id={inputId}
          required={required}
          aria-invalid={error ? true : undefined}
          aria-describedby={describedBy(inputId, hint, error)}
          className={controlInnerClasses}
          {...inputProps}
        />
        {suffix ? (
          <span className="text-sm text-fg-muted">{suffix}</span>
        ) : null}
      </div>
    </FieldShell>
  );
}
