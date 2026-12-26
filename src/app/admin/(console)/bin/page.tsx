import { BinView } from "@/components/pages/admin-bin";
import { adminPageTitle } from "@/lib/admin/admin-page-title";

export const generateMetadata = () => adminPageTitle("binTitle");

// What was deleted in the last 30 days (plan 26 B): dynamic per request.
export default function AdminBinPage({
  searchParams,
}: PageProps<"/admin/bin">) {
  return <BinView searchParams={searchParams} />;
}
