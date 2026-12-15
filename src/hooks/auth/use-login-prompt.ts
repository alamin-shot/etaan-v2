"use client";

import { useCallback } from "react";
import { useShallow } from "zustand/react/shallow";

import { usePromptClaim } from "@/hooks/auth/use-prompt-claim";
import { useEscapeKey } from "@/hooks/common/use-escape-key";
import { useTextFieldFocus } from "@/hooks/common/use-text-field-focus";
import { useAuthStore } from "@/hooks/store/use-auth-store";
import { useUiStore } from "@/hooks/store/use-ui-store";
import { selectAuthStatus } from "@/store/auth/auth-selectors";
import {
  selectActivePrompt,
  selectPromptActions,
} from "@/store/ui/ui-selectors";
import type { LoginPromptState } from "@/types/hooks/auth";
import type { LoginPromptId } from "@/types/store/ui-feedback";

// D-230: a non-blocking login prompt. Shown to anonymous visitors only, at most one per page
// view, never while a text field has focus (it waits for blur), hidden 7 days after "Not now".
export function useLoginPrompt(id: LoginPromptId): LoginPromptState {
  const anonymous = useAuthStore(selectAuthStatus) === "anonymous";
  usePromptClaim(id, anonymous);
  const active = useUiStore(selectActivePrompt);
  const { dismissPrompt } = useUiStore(useShallow(selectPromptActions));
  const typing = useTextFieldFocus();
  const dismiss = useCallback(
    () => dismissPrompt(id, Date.now()),
    [dismissPrompt, id],
  );
  const owns = active?.id === id && active.open;
  const visible = anonymous && owns && !typing;
  useEscapeKey(dismiss, visible);
  return { visible, dismiss };
}
