import { TwoFactorForm } from "./forms/TwoFactorForm";
import { StaffAuthCard } from "@/components/shared/admin/StaffAuthCard";
import { siteConfig } from "@/config/site/site";
import { safeAdminReturnTo } from "@/lib/admin/safe-admin-return-to";
import { getDictionary } from "@/lib/i18n/get-dictionary";
import { fill } from "@/lib/text/fill";
import type { StaffAuthViewProps } from "@/types/components/pages/admin-login";

// Staff sign-in, step 2 (plan 16 §1): the authenticator code. proxy.ts sends visitors without a
// pending sign-in (`adm_2fa`) back to /admin/login.
export async function TwoFactorView({ searchParams }: StaffAuthViewProps) {
  const [t, params] = await Promise.all([getDictionary("admin"), searchParams]);
  return (
    <StaffAuthCard t={t} title={t.twoFactor.heading}>
      <p className="text-fg-muted">
        {fill(t.twoFactor.intro, { brand: siteConfig.name })}
      </p>
      <TwoFactorForm
        t={t}
        returnTo={safeAdminReturnTo(String(params.returnTo ?? ""))}
      />
      <p className="text-sm text-fg-muted">{t.twoFactor.lostDevice}</p>
    </StaffAuthCard>
  );
}
