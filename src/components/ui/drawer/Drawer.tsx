"use client";

import { useId } from "react";

import { drawerBodyClasses, drawerSideClasses } from "./drawer-classes";
import { DialogHeader } from "@/components/ui/dialog";
import { useDialogElement } from "@/hooks/common/use-dialog-element";
import { useSheetDrag } from "@/hooks/common/use-sheet-drag";
import { cn } from "@/lib/cn";
import type { DrawerProps } from "@/types/components/ui/overlay";

// Panel on a native <dialog> (D-190): cart, size guide, filters, product info. Default "auto" (D-206):
// bottom sheet below md (square corners D-183, drag handle, max 85dvh), right panel from md. Slides 300 ms.
export function Drawer({
  open,
  onClose,
  title,
  closeLabel,
  children,
  footer,
  side = "auto",
  closePosition = "end",
  className,
}: DrawerProps) {
  const ref = useDialogElement(open, onClose);
  const titleId = useId();
  useSheetDrag(ref, side, onClose);
  const sheet = side === "auto" || side === "bottom";

  return (
    <dialog
      ref={ref}
      data-side={side}
      aria-labelledby={titleId}
      className={cn("ui-dialog shadow-lg", drawerSideClasses[side], className)}
    >
      <div className={cn("flex flex-col", drawerBodyClasses[side])}>
        {/* Top area: drag here to close the sheet (D-207); the page does not scroll from it. */}
        <div
          data-sheet-handle=""
          className={cn(sheet && "touch-none md:touch-auto")}
        >
          {sheet ? (
            <span
              aria-hidden="true"
              className={cn(
                "mx-auto mt-2 block h-1 w-10 bg-border-strong",
                side === "auto" && "md:hidden",
              )}
            />
          ) : null}
          <DialogHeader
            title={title}
            titleId={titleId}
            closeLabel={closeLabel}
            onClose={onClose}
            closePosition={closePosition}
          />
        </div>
        <div
          data-sheet-body=""
          className="flex-1 overflow-y-auto overscroll-contain p-5"
        >
          {children}
        </div>
        {footer ? (
          <footer className="border-t border-border p-5">{footer}</footer>
        ) : null}
      </div>
    </dialog>
  );
}
