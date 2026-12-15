"use client";

import { useEffect } from "react";
import { useShallow } from "zustand/react/shallow";

import { useUiStore } from "@/hooks/store/use-ui-store";
import { isPromptDismissed } from "@/lib/auth/is-prompt-dismissed";
import { selectPromptActions } from "@/store/ui/ui-selectors";
import {
  promptDismissedAt,
  rehydratePromptDismissals,
} from "@/store/ui/ui-outside";
import type { LoginPromptId } from "@/types/store/ui-feedback";

// Claims this page view for the prompt when allowed: only for anonymous visitors, not within
// 7 days of a dismissal, and only if no other prompt owns the view. Released on unmount.
export function usePromptClaim(id: LoginPromptId, allowed: boolean) {
  const { claimPrompt, releasePrompt } = useUiStore(
    useShallow(selectPromptActions),
  );
  useEffect(() => {
    if (!allowed) return;
    let live = true;
    void Promise.resolve(rehydratePromptDismissals()).then(() => {
      if (!live || isPromptDismissed(promptDismissedAt(id), Date.now())) return;
      claimPrompt(id);
    });
    return () => {
      live = false;
      releasePrompt(id);
    };
  }, [id, allowed, claimPrompt, releasePrompt]);
}
