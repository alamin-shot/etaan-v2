import { Suspense } from "react";

import { AccountDetails } from "./sections/AccountDetails";
import { AuthCard } from "@/components/features/auth";
import { PrivateArea } from "@/components/features/session";
import { Loader } from "@/components/shared/loader";
import { getDictionary } from "@/lib/i18n/get-dictionary";

// /account, minimal (D-227 Q3, D-247): a static frame with the h1; the details are a per-request
// hole that checks the session on the server. The full account area arrives in M9.
export async function AccountView() {
  const t = await getDictionary("auth");
  return (
    <AuthCard title={t.accountTitle}>
      <PrivateArea>
        <Suspense fallback={<Loader variant="section" />}>
          <AccountDetails t={t} />
        </Suspense>
      </PrivateArea>
    </AuthCard>
  );
}
