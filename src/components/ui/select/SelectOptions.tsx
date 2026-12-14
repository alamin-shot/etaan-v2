import { Icon } from "@/components/ui/icon";
import { cn } from "@/lib/cn";
import type { SelectOptionsProps } from "@/types/components/ui/menu";

export function SelectOptions({
  options,
  value,
  onChoose,
}: SelectOptionsProps) {
  return options.map((option) => {
    const selected = option.value === value;
    return (
      // Keyboard choice is handled on the listbox (use-listbox); click picks with the mouse.
      // eslint-disable-next-line jsx-a11y/click-events-have-key-events
      <li
        key={option.value}
        role="option"
        tabIndex={-1}
        data-value={option.value}
        aria-selected={selected}
        aria-disabled={option.disabled || undefined}
        onClick={option.disabled ? undefined : () => onChoose(option.value)}
        className={cn(
          "flex min-h-11 cursor-pointer items-center justify-between gap-3 px-3 text-sm",
          "hover:bg-bg-subtle focus-visible:bg-bg-subtle focus-visible:-outline-offset-2",
          selected && "font-medium",
          option.disabled && "cursor-not-allowed text-fg-muted line-through",
        )}
      >
        {option.label}
        {selected ? <Icon name="check" size={16} /> : null}
      </li>
    );
  });
}
