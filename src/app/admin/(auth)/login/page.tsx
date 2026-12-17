import { Suspense } from "react";

import { StaffLoginView } from "@/components/pages/admin-login";
import { Loader } from "@/components/shared/loader";
import { adminPageTitle } from "@/lib/admin/admin-page-title";

export const generateMetadata = () => adminPageTitle("loginTitle");

// Staff sign-in, step 1 (plan 16 §2): dynamic (returnTo, reason), never cached.
export default function StaffLoginPage({
  searchParams,
}: PageProps<"/admin/login">) {
  return (
    <Suspense fallback={<Loader variant="section" />}>
      <StaffLoginView searchParams={searchParams} />
    </Suspense>
  );
}
