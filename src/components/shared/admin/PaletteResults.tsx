import { Icon } from "@/components/ui/icon";
import { cn } from "@/lib/cn";
import { fill } from "@/lib/text/fill";
import type { PaletteResultsProps } from "@/types/components/shared/admin";

// The palette's listbox; the highlighted row follows the arrow keys (aria-activedescendant).
export function PaletteResults({
  t,
  listId,
  items,
  activeIndex,
  optionId,
  onPick,
  query,
}: PaletteResultsProps) {
  if (items.length === 0) {
    return (
      <p className="px-2 py-6 text-center text-sm text-fg-muted">
        {fill(t.palette.empty, { query })}
      </p>
    );
  }
  return (
    <ul
      id={listId}
      role="listbox"
      aria-label={t.palette.groupPages}
      className="flex flex-col"
    >
      {items.map((item, index) => (
        // Pointer users click a row; keyboard users move with the arrows on the input (combobox).
        // eslint-disable-next-line jsx-a11y/click-events-have-key-events
        <li
          key={item.id}
          id={optionId(index)}
          role="option"
          aria-selected={index === activeIndex}
          onClick={() => onPick(item)}
          className={cn(
            "flex cursor-pointer items-center gap-3 px-3 py-2 text-sm",
            index === activeIndex && "bg-bg-subtle",
          )}
        >
          <Icon name={item.icon} size={16} />
          {t.nav[item.id]}
        </li>
      ))}
    </ul>
  );
}
