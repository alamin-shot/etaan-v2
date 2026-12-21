import { useId } from "react";

import {
  ChoiceText,
  choiceFocusClasses,
  choiceRowClasses,
} from "@/components/ui/choice";
import { cn } from "@/lib/cn";
import type { RadioProps } from "@/types/components/ui/choice";

export function Radio({
  id,
  label,
  description,
  variant = "default",
  className,
  ...inputProps
}: RadioProps) {
  const autoId = useId();
  const inputId = id ?? autoId;
  const descriptionId = description ? `${inputId}-hint` : undefined;
  const labelId = `${inputId}-label`;

  return (
    <label
      htmlFor={inputId}
      className={cn(
        choiceRowClasses,
        variant === "cards" &&
          "rounded-control border border-border px-4 has-[:checked]:border-border-strong has-[:checked]:bg-bg-subtle",
        className,
      )}
    >
      <input
        id={inputId}
        type="radio"
        aria-labelledby={labelId}
        aria-describedby={descriptionId}
        className="peer sr-only"
        {...inputProps}
      />
      <span
        aria-hidden="true"
        className={cn(
          "mt-0.5 flex size-5 shrink-0 items-center justify-center rounded-full border border-border-strong bg-bg",
          "after:size-2.5 after:rounded-full after:bg-transparent peer-checked:after:bg-accent",
          choiceFocusClasses,
        )}
      />
      <ChoiceText
        labelId={labelId}
        label={label}
        description={description}
        descriptionId={descriptionId}
      />
    </label>
  );
}
