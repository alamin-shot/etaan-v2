import { Suspense } from "react";

import { AdminForbiddenView } from "@/components/pages/admin-errors";
import { Loader } from "@/components/shared/loader";
import { adminPageTitle } from "@/lib/admin/admin-page-title";

export const generateMetadata = () => adminPageTitle("forbiddenTitle");

// No access (plan 16 §4); proxy.ts returns this page with status 403.
export default function AdminForbiddenPage() {
  return (
    <Suspense fallback={<Loader variant="section" />}>
      <AdminForbiddenView />
    </Suspense>
  );
}
