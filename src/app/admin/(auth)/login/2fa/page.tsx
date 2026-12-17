import { Suspense } from "react";

import { TwoFactorView } from "@/components/pages/admin-login";
import { Loader } from "@/components/shared/loader";
import { adminPageTitle } from "@/lib/admin/admin-page-title";

export const generateMetadata = () => adminPageTitle("twoFactorTitle");

// Staff sign-in, step 2 (plan 16 §2): needs the pending sign-in cookie (checked in proxy.ts).
export default function StaffTwoFactorPage({
  searchParams,
}: PageProps<"/admin/login/2fa">) {
  return (
    <Suspense fallback={<Loader variant="section" />}>
      <TwoFactorView searchParams={searchParams} />
    </Suspense>
  );
}
