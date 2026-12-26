"use client";

import { createPortal } from "react-dom";

import { useOnceOpen } from "@/hooks/common/use-once-open";
import type { OutsideFormProps } from "@/types/components/shared/admin-dialog";

// A dialog with its own form, opened from inside another form: it stands outside that form in the
// page, and saving it never saves the one behind it.
export function OutsideForm({ open, children }: OutsideFormProps) {
  if (!useOnceOpen(open)) return null;
  return createPortal(
    <div onSubmit={(event) => event.stopPropagation()}>{children}</div>,
    document.body,
  );
}
