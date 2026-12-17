import { Suspense } from "react";

import { DemoOauthChoices } from "./sections/DemoOauthChoices";
import { AuthCard } from "@/components/features/auth";
import { Loader } from "@/components/shared/loader";
import { OAUTH_PROVIDER_NAMES } from "@/constants/auth/oauth";
import { getDictionary } from "@/lib/i18n/get-dictionary";
import { fill } from "@/lib/text/fill";
import type { DemoOauthViewProps } from "@/types/components/pages/demo-oauth";

// /demo/oauth/{p} (D-243): stands in for the Google/Facebook sign-in page on mocks only.
export async function DemoOauthView({
  provider,
  searchParams,
}: DemoOauthViewProps) {
  const t = await getDictionary("auth");
  const title = fill(t.demoOauthTitle, {
    provider: OAUTH_PROVIDER_NAMES[provider],
  });
  return (
    <AuthCard title={title}>
      <Suspense fallback={<Loader variant="section" />}>
        <DemoOauthChoices
          t={t}
          provider={provider}
          searchParams={searchParams}
        />
      </Suspense>
    </AuthCard>
  );
}
