import { VerifyEmailStatus } from "./sections/VerifyEmailStatus";
import { AuthCard } from "@/components/features/auth";
import { getDictionary } from "@/lib/i18n/get-dictionary";

// /verify-email?token=…: static shell; the leaf posts the token once.
export async function VerifyEmailView() {
  const t = await getDictionary("auth");
  return (
    <AuthCard title={t.verifyTitle}>
      <VerifyEmailStatus t={t} />
    </AuthCard>
  );
}
