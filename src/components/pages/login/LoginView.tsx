import { Suspense } from "react";

import { ComingSoon } from "./sections/ComingSoon";
import { LoginNotice } from "./sections/LoginNotice";
import { OauthButtonList } from "./sections/OauthButtonList";
import { OauthButtons } from "./sections/OauthButtons";
import { LoginGate } from "./forms/LoginGate";
import { OtpLoginForm } from "./forms/OtpLoginForm";
import { AuthCard } from "@/components/features/auth";
import { Accordion } from "@/components/ui/accordion";
import { OAUTH_PROVIDERS } from "@/constants/auth/oauth";
import { getDictionary } from "@/lib/i18n/get-dictionary";
import { customerSignInOpen } from "@/lib/auth/customer-sign-in-open";
import { oauthEnabled } from "@/lib/auth/oauth-enabled";
import type { LoginViewProps } from "@/types/components/pages/auth";

// /login (D-230, D-240): one passwordless sign-in for new and returning customers; Google and
// Facebook under "Other ways to sign in" (closed), only when switched on (D-243).
// While customer sign-in is closed, the page says "Coming soon" (D-293).
export async function LoginView({ searchParams }: LoginViewProps) {
  const t = await getDictionary("auth");
  if (!customerSignInOpen()) {
    return (
      <AuthCard title={t.comingSoonTitle}>
        <ComingSoon />
      </AuthCard>
    );
  }
  const providers = OAUTH_PROVIDERS.filter(oauthEnabled);
  const fallback = <OauthButtonList t={t} providers={providers} />;
  return (
    <AuthCard title={t.loginHeading}>
      <p className="text-fg-muted">{t.loginSubtitle}</p>
      <Suspense fallback={null}>
        <LoginNotice t={t} searchParams={searchParams} />
      </Suspense>
      <LoginGate>
        <OtpLoginForm t={t} />
      </LoginGate>
      {providers.length > 0 && (
        <Accordion
          items={[
            {
              id: "other-ways",
              title: t.otherWays,
              content: (
                <Suspense fallback={fallback}>
                  <OauthButtons
                    t={t}
                    providers={providers}
                    searchParams={searchParams}
                  />
                </Suspense>
              ),
            },
          ]}
        />
      )}
    </AuthCard>
  );
}
