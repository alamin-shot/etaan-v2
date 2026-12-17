"use client";

import { usePrivateVisible } from "@/hooks/auth/use-private-visible";
import type { PrivateAreaProps } from "@/types/components/features/session";

// Wraps the content of a private page: hidden the moment the tab is signed out (D-248).
export function PrivateArea({ children }: PrivateAreaProps) {
  return usePrivateVisible() ? children : null;
}
