"use client";

import { useId } from "react";

import { DialogHeader } from "@/components/ui/dialog";
import { useDialogElement } from "@/hooks/common/use-dialog-element";
import { cn } from "@/lib/cn";
import type { ModalProps } from "@/types/components/ui/overlay";

// Native <dialog> (D-190): focus stays inside, Esc and backdrop close, focus returns to the trigger.
export function Modal({
  open,
  onClose,
  title,
  closeLabel,
  children,
  footer,
  variant = "center",
  className,
}: ModalProps) {
  const ref = useDialogElement(open, onClose);
  const titleId = useId();

  return (
    <dialog
      ref={ref}
      aria-labelledby={titleId}
      className={cn(
        "ui-dialog m-auto max-h-[calc(100dvh-2rem)] w-[calc(100%-2rem)] max-w-lg rounded-card shadow-lg",
        variant === "fullscreen-mobile" &&
          "max-sm:m-0 max-sm:h-dvh max-sm:max-h-dvh max-sm:w-full max-sm:max-w-full max-sm:rounded-none",
        className,
      )}
    >
      <div className="flex max-h-[inherit] flex-col max-sm:h-full">
        <DialogHeader
          title={title}
          titleId={titleId}
          closeLabel={closeLabel}
          onClose={onClose}
        />
        <div className="flex-1 overflow-y-auto p-5">{children}</div>
        {footer ? (
          <footer className="border-t border-border p-5">{footer}</footer>
        ) : null}
      </div>
    </dialog>
  );
}
