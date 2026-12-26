import { Suspense } from "react";

import { AcceptInviteView } from "@/components/pages/admin-invite";
import { Loader } from "@/components/shared/loader";
import { adminPageTitle } from "@/lib/admin/admin-page-title";

export const generateMetadata = () => adminPageTitle("inviteTitle");

// Opened from the invitation email: dynamic (token), never cached.
export default function AdminInvitePage({
  searchParams,
}: PageProps<"/admin/invite">) {
  return (
    <Suspense fallback={<Loader variant="section" />}>
      <AcceptInviteView searchParams={searchParams} />
    </Suspense>
  );
}
