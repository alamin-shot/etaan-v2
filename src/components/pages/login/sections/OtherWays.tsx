import { EmailLoginForm } from "@/components/pages/login/forms/EmailLoginForm";
import { AuthAltLink } from "@/components/features/auth";
import type { AuthTextProps } from "@/types/components/pages/auth";

// Inside "Other ways to sign in": email + password, then the forgot / register links. Google and
// Facebook join here in batch 7, hidden until their env vars are set (D-227 Q6).
export function OtherWays({ t }: AuthTextProps) {
  return (
    <div className="flex flex-col gap-4 pt-2">
      <EmailLoginForm t={t} />
      <AuthAltLink label={t.forgotLink} href="/forgot-password" />
      <AuthAltLink label={t.createAccountLink} href="/register" />
    </div>
  );
}
