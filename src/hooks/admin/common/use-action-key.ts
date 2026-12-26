"use client";

import { useRef } from "react";

import type { ActionKeyState } from "@/types/hooks/admin-editor";

// One Idempotency-Key per try (§18.8): pressing again after a lost connection sends the same key, so
// the backend answers with what it already did.
export function useActionKey(): ActionKeyState {
  const key = useRef<string | null>(null);
  return {
    current: () => (key.current ??= crypto.randomUUID()),
    settle: (result) => {
      const unsure =
        !result.ok && (result.error.isNetwork || result.error.status >= 500);
      if (!unsure) key.current = null;
    },
  };
}
