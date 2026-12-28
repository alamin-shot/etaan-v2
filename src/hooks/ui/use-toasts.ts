"use client";

import { useSiteUpdated } from "./use-site-updated";
import { useUiStore } from "@/hooks/store/use-ui-store";
import { selectDismissToast, selectToasts } from "@/store/ui/ui-selectors";

// The toast list and its close action (Toaster), with the message for a tab from an older version.
export function useToasts() {
  useSiteUpdated();
  const toasts = useUiStore(selectToasts);
  const dismiss = useUiStore(selectDismissToast);
  return { toasts, dismiss };
}
