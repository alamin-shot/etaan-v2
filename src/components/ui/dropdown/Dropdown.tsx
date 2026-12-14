"use client";

import { useId } from "react";

import { DropdownItemView } from "./DropdownItemView";
import { buttonClasses } from "@/components/ui/button/button-classes";
import { Icon } from "@/components/ui/icon";
import { Popover } from "@/components/ui/popover";
import { useMenu } from "@/hooks/common/use-menu";
import type { DropdownProps } from "@/types/components/ui/menu";

// Menu button (account menu and similar). Open state is visual micro-state (§10.5).
export function Dropdown({
  label,
  items,
  onSelect,
  placement = "bottom-end",
  className,
}: DropdownProps) {
  const menuId = useId();
  const {
    open,
    onClose,
    onToggle,
    triggerRef,
    menuRef,
    onTriggerKeyDown,
    onMenuKeyDown,
    closeAndReturn,
  } = useMenu();

  return (
    <>
      <button
        ref={triggerRef}
        type="button"
        aria-haspopup="menu"
        aria-expanded={open}
        aria-controls={menuId}
        onClick={onToggle}
        onKeyDown={onTriggerKeyDown}
        className={buttonClasses({
          variant: "outline",
          size: "md",
          fullWidth: false,
          className,
        })}
      >
        {label}
        <Icon name="chevron-down" size={16} />
      </button>
      <Popover
        open={open}
        onClose={onClose}
        anchorRef={triggerRef}
        placement={placement}
        id={menuId}
        role="menu"
        label={label}
        className="min-w-48 py-1"
      >
        {/* Arrow keys move between the menu items (handled on the menu container). */}
        {/* eslint-disable-next-line jsx-a11y/no-static-element-interactions */}
        <div ref={menuRef} onKeyDown={onMenuKeyDown}>
          {items.map((item) => (
            <DropdownItemView
              key={item.id}
              item={item}
              onChoose={() => {
                onSelect?.(item.id);
                closeAndReturn();
              }}
            />
          ))}
        </div>
      </Popover>
    </>
  );
}
