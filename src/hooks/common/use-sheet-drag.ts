"use client";

import { useEffect, useRef } from "react";
import type { RefObject } from "react";

import { attachSheetDrag } from "@/lib/dom/sheet-drag";
import type { DrawerSide } from "@/types/components/ui/overlay";

// Swipe-to-close on the mobile bottom sheet (D-207); no effect on side panels.
export function useSheetDrag(
  dialogRef: RefObject<HTMLDialogElement | null>,
  side: DrawerSide,
  onClose: () => void,
) {
  const onCloseRef = useRef(onClose);

  useEffect(() => {
    onCloseRef.current = onClose;
  }, [onClose]);

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog || (side !== "auto" && side !== "bottom")) return;
    return attachSheetDrag(dialog, side, () => onCloseRef.current());
  }, [dialogRef, side]);
}
