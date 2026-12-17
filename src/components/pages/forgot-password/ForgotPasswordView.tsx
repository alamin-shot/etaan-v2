import { ForgotPasswordForm } from "./forms/ForgotPasswordForm";
import { AuthAltLink, AuthCard } from "@/components/features/auth";
import { getDictionary } from "@/lib/i18n/get-dictionary";

// /forgot-password: static shell, form leaf.
export async function ForgotPasswordView() {
  const t = await getDictionary("auth");
  return (
    <AuthCard title={t.forgotTitle}>
      <p className="text-fg-muted">{t.forgotText}</p>
      <ForgotPasswordForm t={t} />
      <AuthAltLink label={t.backToSignIn} href="/login" />
    </AuthCard>
  );
}
