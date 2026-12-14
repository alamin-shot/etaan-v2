"use client";

import { useCallback, useState } from "react";

import type { Disclosure } from "@/types/hooks/overlay";

// Open/closed flag for one overlay (visual micro-state, §10.5).
export function useDisclosure(initial = false): Disclosure {
  const [open, setOpen] = useState(initial);
  const onOpen = useCallback(() => setOpen(true), []);
  const onClose = useCallback(() => setOpen(false), []);
  const onToggle = useCallback(() => setOpen((value) => !value), []);
  return { open, onOpen, onClose, onToggle };
}
