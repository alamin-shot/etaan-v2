import { useId } from "react";

import {
  ChoiceText,
  choiceFocusClasses,
  choiceRowClasses,
} from "@/components/ui/choice";
import { cn } from "@/lib/cn";
import type { SwitchProps } from "@/types/components/ui/choice";

// A checkbox announced as a switch (role="switch"); used by the theme toggle row (D-187).
export function Switch({
  id,
  label,
  description,
  className,
  ...inputProps
}: SwitchProps) {
  const autoId = useId();
  const inputId = id ?? autoId;
  const descriptionId = description ? `${inputId}-hint` : undefined;
  const labelId = `${inputId}-label`;

  return (
    <label
      htmlFor={inputId}
      className={cn(
        choiceRowClasses,
        "items-center justify-between",
        className,
      )}
    >
      <ChoiceText
        labelId={labelId}
        label={label}
        description={description}
        descriptionId={descriptionId}
      />
      <input
        id={inputId}
        type="checkbox"
        aria-labelledby={labelId}
        role="switch"
        aria-describedby={descriptionId}
        className="peer sr-only"
        {...inputProps}
      />
      <span
        aria-hidden="true"
        className={cn(
          "relative h-6 w-11 shrink-0 rounded-full border border-border-strong bg-bg-subtle transition-colors duration-(--duration-fast)",
          "after:absolute after:top-0.5 after:left-0.5 after:size-4.5 after:rounded-full after:bg-fg-muted after:transition-transform after:duration-(--duration-fast)",
          "peer-checked:border-bg-inverse peer-checked:bg-bg-inverse peer-checked:after:translate-x-5 peer-checked:after:bg-fg-inverse",
          choiceFocusClasses,
        )}
      />
    </label>
  );
}
