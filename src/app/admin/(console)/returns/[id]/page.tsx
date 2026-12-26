import { ReturnView } from "@/components/pages/admin-return";
import { adminPageTitle } from "@/lib/admin/admin-page-title";

export const generateMetadata = () => adminPageTitle("returnTitle");

// One return or exchange (plan 24 F): dynamic per request.
export default function AdminReturnPage({
  params,
}: PageProps<"/admin/returns/[id]">) {
  return <ReturnView params={params} />;
}
