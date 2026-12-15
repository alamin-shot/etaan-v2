"use client";

import { useUiStore } from "@/hooks/store/use-ui-store";
import { selectDismissToast, selectToasts } from "@/store/ui/ui-selectors";

// The toast list and its close action (Toaster).
export function useToasts() {
  const toasts = useUiStore(selectToasts);
  const dismiss = useUiStore(selectDismissToast);
  return { toasts, dismiss };
}
