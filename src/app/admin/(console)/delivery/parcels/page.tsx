import { ParcelsView } from "@/components/pages/admin-delivery";
import { adminPageTitle } from "@/lib/admin/admin-page-title";

export const generateMetadata = () => adminPageTitle("parcelsTitle");

// Parcels on their way (plan 25 L): dynamic per request.
export default function AdminParcelsPage({
  searchParams,
}: PageProps<"/admin/delivery/parcels">) {
  return <ParcelsView searchParams={searchParams} />;
}
