import {
  controlBoxClasses,
  controlErrorClasses,
} from "@/components/ui/field/control-classes";
import { Icon } from "@/components/ui/icon";
import { describedBy } from "@/lib/a11y/field-ids";
import { cn } from "@/lib/cn";
import type { FieldTriggerProps } from "@/types/components/ui/field";

export function FieldTrigger({
  ref,
  id,
  listId,
  open,
  disabled,
  hint,
  error,
  text,
  isPlaceholder,
  onClick,
  onKeyDown,
  popupRole = "listbox",
  icon = "chevron-down",
}: FieldTriggerProps) {
  return (
    <button
      ref={ref}
      id={id}
      type="button"
      disabled={disabled}
      aria-haspopup={popupRole}
      aria-expanded={open}
      aria-controls={listId}
      aria-describedby={describedBy(id, hint, error)}
      onClick={onClick}
      onKeyDown={onKeyDown}
      className={cn(
        controlBoxClasses,
        "h-11 justify-between px-3 text-left text-base outline-none",
        "focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-focus",
        error && controlErrorClasses,
      )}
    >
      <span className={cn("truncate", isPlaceholder && "text-fg-muted")}>
        {text}
      </span>
      <Icon name={icon} size={16} />
    </button>
  );
}
