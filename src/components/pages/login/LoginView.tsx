import { Suspense } from "react";

import { LoginNotice } from "./sections/LoginNotice";
import { OtherWays } from "./sections/OtherWays";
import { PhoneLoginForm } from "./forms/PhoneLoginForm";
import { AuthCard } from "@/components/features/auth";
import { Accordion } from "@/components/ui/accordion";
import { getDictionary } from "@/lib/i18n/get-dictionary";
import type { LoginViewProps } from "@/types/components/pages/auth";

// /login (D-230): phone first; email + password behind "Other ways to sign in" (closed).
export async function LoginView({ searchParams }: LoginViewProps) {
  const t = await getDictionary("auth");
  return (
    <AuthCard title={t.loginHeading}>
      <Suspense fallback={null}>
        <LoginNotice t={t} searchParams={searchParams} />
      </Suspense>
      <PhoneLoginForm t={t} />
      <Accordion
        items={[
          {
            id: "other-ways",
            title: t.otherWays,
            content: <OtherWays t={t} />,
          },
        ]}
      />
    </AuthCard>
  );
}
