import { ResetPasswordForm } from "./forms/ResetPasswordForm";
import { AuthCard } from "@/components/features/auth";
import { getDictionary } from "@/lib/i18n/get-dictionary";

// /reset-password?token=…: static shell; the token is read by the form when it is sent.
export async function ResetPasswordView() {
  const t = await getDictionary("auth");
  return (
    <AuthCard title={t.resetTitle}>
      <ResetPasswordForm t={t} />
    </AuthCard>
  );
}
