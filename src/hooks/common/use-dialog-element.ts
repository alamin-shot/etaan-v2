"use client";

import { useEffect, useRef } from "react";

import { lockScroll, unlockScroll } from "@/lib/dom/scroll-lock";
import { waitForAnimations } from "@/lib/dom/wait-for-animations";

// Drives a native <dialog> from an `open` prop (D-190): showModal, animated close,
// page scroll lock, Esc and backdrop close through onClose, focus back to the trigger.
export function useDialogElement(open: boolean, onClose: () => void) {
  const ref = useRef<HTMLDialogElement>(null);
  const returnFocus = useRef<HTMLElement | null>(null);
  const onCloseRef = useRef(onClose);

  useEffect(() => {
    onCloseRef.current = onClose;
  }, [onClose]);

  useEffect(() => {
    const dialog = ref.current;
    if (!dialog) return;
    if (open && dialog.open) {
      dialog.removeAttribute("data-closing");
      return;
    }
    if (open) {
      const active = document.activeElement;
      returnFocus.current = active instanceof HTMLElement ? active : null;
      dialog.removeAttribute("data-closing");
      dialog.showModal();
      lockScroll();
      return;
    }
    if (!open && dialog.open) {
      let cancelled = false;
      dialog.setAttribute("data-closing", "");
      void waitForAnimations(dialog).then(() => {
        if (cancelled) return;
        dialog.removeAttribute("data-closing");
        dialog.close();
        unlockScroll();
        returnFocus.current?.focus();
      });
      return () => {
        cancelled = true;
      };
    }
  }, [open]);

  useEffect(() => {
    const dialog = ref.current;
    if (!dialog) return;
    const onCancel = (event: Event) => {
      event.preventDefault();
      onCloseRef.current();
    };
    const onClick = (event: MouseEvent) => {
      if (event.target === dialog) onCloseRef.current();
    };
    dialog.addEventListener("cancel", onCancel);
    dialog.addEventListener("click", onClick);
    return () => {
      dialog.removeEventListener("cancel", onCancel);
      dialog.removeEventListener("click", onClick);
      if (dialog.open) {
        dialog.close();
        unlockScroll();
      }
    };
  }, []);

  return ref;
}
