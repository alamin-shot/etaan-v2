import { ActivityView } from "@/components/pages/admin-activity";
import { adminPageTitle } from "@/lib/admin/admin-page-title";

export const generateMetadata = () => adminPageTitle("activityTitle");

// Who changed what (plan 24 C): dynamic per request.
export default function AdminActivityPage({
  searchParams,
}: PageProps<"/admin/activity">) {
  return <ActivityView searchParams={searchParams} />;
}
