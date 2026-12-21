"use client";

import { useAnchoredPopover } from "@/hooks/common/use-anchored-popover";
import { cn } from "@/lib/cn";
import type { PopoverProps } from "@/types/components/ui/overlay";

// Floating panel next to an anchor (D-191, D-199); base for Dropdown, Select and DatePicker.
export function Popover({
  open,
  onClose,
  anchorRef,
  placement,
  matchWidth,
  id,
  role,
  label,
  children,
  className,
}: PopoverProps) {
  const ref = useAnchoredPopover({
    open,
    onClose,
    anchorRef,
    placement,
    matchWidth,
  });

  return (
    <div
      ref={ref}
      id={id}
      popover="manual"
      role={role}
      aria-label={role ? label : undefined}
      className={cn(
        "ui-popover overflow-auto rounded-control border border-border bg-bg p-0 text-fg shadow-sm",
        className,
      )}
    >
      {children}
    </div>
  );
}
