"use client";

import { useState } from "react";

import type { ConfirmTextState } from "@/types/hooks/admin-list";

// "Type DELETE to confirm": the typed word starts empty each time the dialog opens; without a
// required word the action is always allowed.
export function useConfirmText(
  open: boolean,
  requireText?: string,
): ConfirmTextState {
  const [typed, setTyped] = useState("");
  const [wasOpen, setWasOpen] = useState(open);
  if (wasOpen !== open) {
    setWasOpen(open);
    if (open) setTyped("");
  }
  return {
    typed,
    setTyped,
    allowed: !requireText || typed.trim() === requireText,
  };
}
