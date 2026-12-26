import { CollectionsView } from "@/components/pages/admin-collections";
import { adminPageTitle } from "@/lib/admin/admin-page-title";

export const generateMetadata = () => adminPageTitle("collectionsTitle");

// Collections (plan 25 M): dynamic per request.
export default function AdminCollectionsPage({
  searchParams,
}: PageProps<"/admin/collections">) {
  return <CollectionsView searchParams={searchParams} />;
}
