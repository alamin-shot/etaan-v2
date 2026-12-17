"use client";

import { ResendVerificationForm } from "@/components/pages/verify-email/forms/ResendVerificationForm";
import { FormAlert } from "@/components/shared/form";
import { Loader } from "@/components/shared/loader";
import { useVerifyEmail } from "@/hooks/auth/use-verify-email";
import type { AuthTextProps } from "@/types/components/pages/auth";

// Confirms the email once after load; on success the page moves on to login (plan 14 §13).
export function VerifyEmailStatus({ t }: AuthTextProps) {
  const status = useVerifyEmail();
  if (status === "checking") {
    return <Loader variant="section" label={t.verifyChecking} />;
  }
  return (
    <div className="flex flex-col gap-4">
      <FormAlert tone="error">{t.linkInvalid}</FormAlert>
      <p className="text-fg-muted">{t.resendText}</p>
      <ResendVerificationForm t={t} />
    </div>
  );
}
