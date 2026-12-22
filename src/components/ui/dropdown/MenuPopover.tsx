import { DropdownItemView } from "./DropdownItemView";
import { Popover } from "@/components/ui/popover";
import type { MenuPopoverProps } from "@/types/components/ui/menu";

// The floating list of a menu button: under Dropdown, and shared by the rows of a table.
export function MenuPopover({
  label,
  items,
  menuRef,
  onKeyDown,
  onChoose,
  ...popover
}: MenuPopoverProps) {
  return (
    <Popover {...popover} role="menu" label={label} className="min-w-48 py-1">
      {/* Arrow keys move between the menu items (handled on the menu container). */}
      {/* eslint-disable-next-line jsx-a11y/no-static-element-interactions */}
      <div ref={menuRef} onKeyDown={onKeyDown}>
        {items.map((item) => (
          <DropdownItemView
            key={item.id}
            item={item}
            onChoose={() => onChoose(item.id)}
          />
        ))}
      </div>
    </Popover>
  );
}
