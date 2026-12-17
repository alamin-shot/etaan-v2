"use client";

import { EmailActionFields } from "@/components/shared/form";
import { useResendVerification } from "@/hooks/auth/use-resend-verification";
import type { AuthTextProps } from "@/types/components/pages/auth";

// "Send a new link" for a used or expired confirmation link (D-237: same answer always).
export function ResendVerificationForm({ t }: AuthTextProps) {
  const { form, onSubmit, done } = useResendVerification(t);
  return (
    <EmailActionFields
      form={form}
      onSubmit={onSubmit}
      done={done}
      emailLabel={t.emailLabel}
      submitLabel={t.newLink}
      busyLabel={t.sending}
      doneText={t.resendDone}
    />
  );
}
