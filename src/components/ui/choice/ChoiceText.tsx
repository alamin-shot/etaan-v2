import { choiceTextClasses } from "./choice-classes";
import type { ChoiceTextProps } from "@/types/components/ui/choice";

export function ChoiceText({
  label,
  labelId,
  description,
  descriptionId,
}: ChoiceTextProps) {
  return (
    <span className={choiceTextClasses}>
      <span id={labelId}>{label}</span>
      {description ? (
        <span id={descriptionId} className="text-xs text-fg-muted">
          {description}
        </span>
      ) : null}
    </span>
  );
}
