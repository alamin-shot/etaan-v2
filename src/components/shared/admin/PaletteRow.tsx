import { AdminIcon } from "./AdminIcon";
import { cn } from "@/lib/cn";
import type { PaletteRowProps } from "@/types/components/shared/admin";

// One result: pointer users click it; keyboard users move with the arrows on the input (combobox).
export function PaletteRow({ item, id, active, onPick }: PaletteRowProps) {
  return (
    // eslint-disable-next-line jsx-a11y/click-events-have-key-events, jsx-a11y/interactive-supports-focus
    <div
      id={id}
      role="option"
      aria-selected={active}
      onClick={() => onPick(item)}
      className={cn(
        "flex min-h-11 cursor-pointer items-center gap-3 rounded-control px-3 text-sm",
        active && "admin-highlight text-accent",
      )}
    >
      <AdminIcon name={item.icon} size={16} />
      <span className="max-w-1/2 shrink-0 truncate">{item.label}</span>
      {item.detail ? (
        <span className="min-w-0 truncate text-xs text-fg-muted">
          {item.detail}
        </span>
      ) : null}
    </div>
  );
}
