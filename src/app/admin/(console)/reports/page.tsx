import { ReportsView } from "@/components/pages/admin-reports";
import { adminPageTitle } from "@/lib/admin/admin-page-title";

export const generateMetadata = () => adminPageTitle("reportsTitle");

// Sales and courier reports (plan 24 I): dynamic per request.
export default function AdminReportsPage({
  searchParams,
}: PageProps<"/admin/reports">) {
  return <ReportsView searchParams={searchParams} />;
}
