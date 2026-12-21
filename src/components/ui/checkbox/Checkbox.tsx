import { useId } from "react";

import {
  ChoiceText,
  choiceFocusClasses,
  choiceRowClasses,
} from "@/components/ui/choice";
import { Icon } from "@/components/ui/icon";
import { describedBy } from "@/lib/a11y/field-ids";
import { cn } from "@/lib/cn";
import type { CheckboxProps } from "@/types/components/ui/choice";

export function Checkbox({
  id,
  label,
  description,
  error,
  className,
  ...inputProps
}: CheckboxProps) {
  const autoId = useId();
  const inputId = id ?? autoId;
  const descriptionId = description ? `${inputId}-hint` : undefined;
  const labelId = `${inputId}-label`;

  return (
    <div className={className}>
      <label htmlFor={inputId} className={choiceRowClasses}>
        <input
          id={inputId}
          type="checkbox"
          aria-labelledby={labelId}
          aria-invalid={error ? true : undefined}
          aria-describedby={describedBy(inputId, description, error)}
          className="peer sr-only"
          {...inputProps}
        />
        <span
          aria-hidden="true"
          className={cn(
            "mt-0.5 flex size-5 shrink-0 items-center justify-center rounded-tick border border-border-strong bg-bg text-transparent",
            "peer-checked:border-primary peer-checked:bg-primary peer-checked:text-on-primary",
            error && "border-danger",
            choiceFocusClasses,
          )}
        >
          <Icon name="check" size={16} />
        </span>
        <ChoiceText
          labelId={labelId}
          label={label}
          description={description}
          descriptionId={descriptionId}
        />
      </label>
      {error ? (
        <p id={`${inputId}-error`} className="text-xs text-danger">
          {error}
        </p>
      ) : null}
    </div>
  );
}
