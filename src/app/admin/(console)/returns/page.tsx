import { ReturnsView } from "@/components/pages/admin-returns";
import { adminPageTitle } from "@/lib/admin/admin-page-title";

export const generateMetadata = () => adminPageTitle("returnsTitle");

// Returns and exchanges (plan 24 F): dynamic per request.
export default function AdminReturnsPage({
  searchParams,
}: PageProps<"/admin/returns">) {
  return <ReturnsView searchParams={searchParams} />;
}
