import { OverviewView } from "@/components/pages/admin-overview";
import { adminPageTitle } from "@/lib/admin/admin-page-title";

export const generateMetadata = () => adminPageTitle("overviewTitle");

// Overview (plan 16 §2): dynamic per request; the numbers stream into their own hole.
export default function AdminOverviewPage({
  searchParams,
}: PageProps<"/admin">) {
  return <OverviewView searchParams={searchParams} />;
}
