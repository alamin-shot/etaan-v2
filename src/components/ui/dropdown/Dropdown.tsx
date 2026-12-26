"use client";

import { useId } from "react";

import { MenuPopover } from "./MenuPopover";
import { buttonClasses } from "@/components/ui/button/button-classes";
import { Icon } from "@/components/ui/icon";
import { useMenu } from "@/hooks/common/use-menu";
import type { DropdownProps } from "@/types/components/ui/menu";

// Menu button (account menu and similar). Open state is visual micro-state (§10.5).
export function Dropdown({
  label,
  items,
  onSelect,
  placement = "bottom-end",
  shortcut,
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
        aria-keyshortcuts={shortcut}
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
      <MenuPopover
        id={menuId}
        open={open}
        onClose={onClose}
        anchorRef={triggerRef}
        placement={placement}
        label={label}
        items={items}
        menuRef={menuRef}
        onKeyDown={onMenuKeyDown}
        onChoose={(id) => {
          onSelect?.(id);
          closeAndReturn();
        }}
      />
    </>
  );
}
