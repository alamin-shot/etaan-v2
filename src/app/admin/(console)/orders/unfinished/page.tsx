import { UnfinishedView } from "@/components/pages/admin-unfinished";
import { adminPageTitle } from "@/lib/admin/admin-page-title";

export const generateMetadata = () => adminPageTitle("unfinishedTitle");

// Checkouts without an order (plan 25 L): dynamic per request.
export default function AdminUnfinishedPage({
  searchParams,
}: PageProps<"/admin/orders/unfinished">) {
  return <UnfinishedView searchParams={searchParams} />;
}
