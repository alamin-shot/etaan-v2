import { RegisterForm } from "./forms/RegisterForm";
import { AuthAltLink, AuthCard } from "@/components/features/auth";
import { getDictionary } from "@/lib/i18n/get-dictionary";

// /register (D-141, D-237): static shell, the form is the client leaf.
export async function RegisterView() {
  const t = await getDictionary("auth");
  return (
    <AuthCard title={t.registerTitle}>
      <RegisterForm t={t} />
      <AuthAltLink
        text={t.haveAccount}
        label={t.haveAccountLink}
        href="/login"
      />
    </AuthCard>
  );
}
