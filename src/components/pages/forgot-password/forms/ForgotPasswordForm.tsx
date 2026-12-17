"use client";

import { EmailActionFields } from "@/components/shared/form";
import { useForgotPassword } from "@/hooks/auth/use-forgot-password";
import type { AuthTextProps } from "@/types/components/pages/auth";

// Forgot password: always "If an account uses this email…" (no enumeration).
export function ForgotPasswordForm({ t }: AuthTextProps) {
  const { form, onSubmit, done } = useForgotPassword(t);
  return (
    <EmailActionFields
      form={form}
      onSubmit={onSubmit}
      done={done}
      emailLabel={t.emailLabel}
      submitLabel={t.sendLink}
      busyLabel={t.sending}
      doneText={t.forgotDone}
    />
  );
}
