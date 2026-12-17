"use client";

import { useEmailActionForm } from "@/hooks/auth/use-email-action-form";
import type { AuthMessages } from "@/types/forms/auth";

const sendReset = async (email: string) =>
  (await import("@/services/auth/account-actions")).requestPasswordReset({
    email,
  });

// Forgot password: always the same "check your inbox" answer (no enumeration).
export function useForgotPassword(t: AuthMessages) {
  return useEmailActionForm(t, sendReset);
}
