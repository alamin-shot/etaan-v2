"use client";

import { LoginPrompt } from "@/components/shared/login-prompt";
import { useLoginPrompt } from "@/hooks/auth/use-login-prompt";
import { loginUrl } from "@/lib/auth/login-url";
import type { TrackPromptProps } from "@/types/components/pages/track";

// "See all your orders in one place" (D-230), only for visitors who are not signed in.
export function TrackPrompt({ t, tAuth }: TrackPromptProps) {
  const { visible, dismiss } = useLoginPrompt("track-order");
  if (!visible) return null;
  return (
    <LoginPrompt
      text={tAuth.trackOrderText}
      actionLabel={t.signIn}
      actionHref={loginUrl("/account/orders", "")}
      dismissLabel={tAuth.promptDismiss}
      closeLabel={tAuth.close}
      onDismiss={dismiss}
    />
  );
}
