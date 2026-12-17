"use client";

import { useLoginContinue } from "@/hooks/auth/use-login-continue";
import type { LoginGateProps } from "@/types/components/pages/login";

// Holds the sign-in form. With a session stamp (<html data-session>, D-249) the form stays
// invisible until this tab is known to be signed out; a live session moves on instead (D-248).
export function LoginGate({ children }: LoginGateProps) {
  const ready = useLoginContinue();
  return (
    <div data-login-form="" data-ready={ready ? "" : undefined}>
      {children}
    </div>
  );
}
