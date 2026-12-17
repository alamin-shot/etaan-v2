"use client";

import { useEmailActionForm } from "@/hooks/auth/use-email-action-form";
import type { AuthMessages } from "@/types/forms/auth";

const sendLink = async (email: string) =>
  (await import("@/services/auth/account-actions")).resendVerification({
    email,
  });

// "Send a new confirmation link" (POST /auth/email/resend { email }, D-237): same answer always.
export function useResendVerification(t: AuthMessages) {
  return useEmailActionForm(t, sendLink);
}
