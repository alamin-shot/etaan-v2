import { DemoNotice } from "./sections/DemoNotice";
import { StaffLoginForm } from "./forms/StaffLoginForm";
import { StaffAuthCard } from "@/components/shared/admin/StaffAuthCard";
import { FormAlert } from "@/components/shared/form";
import { siteConfig } from "@/config/site/site";
import { ADMIN_IDLE_MINUTES } from "@/constants/admin/session";
import { loadDemoStaff } from "@/lib/admin/load-demo-staff";
import { parseAdminLoginReason } from "@/lib/admin/parse-admin-login-reason";
import { safeAdminReturnTo } from "@/lib/admin/safe-admin-return-to";
import { getDictionary } from "@/lib/i18n/get-dictionary";
import { fill } from "@/lib/text/fill";
import type { StaffAuthViewProps } from "@/types/components/pages/admin-login";

const BOX = "rounded-control border border-border bg-bg-subtle p-3";

// Staff sign-in, step 1 (plan 16 §1): why they are here (expired / idle), the form, and the demo
// accounts on mocks only. returnTo is checked here and carried to the 2FA step.
export async function StaffLoginView({ searchParams }: StaffAuthViewProps) {
  // searchParams first: everything after it runs per request (admin pages are never prerendered).
  const params = await searchParams;
  const [t, demo] = await Promise.all([
    getDictionary("admin"),
    loadDemoStaff(),
  ]);
  const returnTo = safeAdminReturnTo(String(params.returnTo ?? ""));
  const reason = parseAdminLoginReason(params.reason);
  const query = new URLSearchParams({ returnTo }).toString();
  return (
    <StaffAuthCard t={t} title={t.login.heading}>
      <p className="text-fg-muted">
        {fill(t.login.intro, { brand: siteConfig.name })}
      </p>
      {reason && (
        <FormAlert tone="info" className={BOX}>
          {reason === "idle"
            ? fill(t.login.idleEnded, { minutes: ADMIN_IDLE_MINUTES })
            : t.login.sessionEnded}
        </FormAlert>
      )}
      <StaffLoginForm
        t={t}
        twoFactorUrl={`/admin/login/2fa?${query}`}
        demo={demo}
      />
      {demo && <DemoNotice t={t} demo={demo} />}
    </StaffAuthCard>
  );
}
