import { MediaView } from "@/components/pages/admin-media";
import { adminPageTitle } from "@/lib/admin/admin-page-title";

export const generateMetadata = () => adminPageTitle("mediaTitle");

// The photo library (plan 25 N): dynamic per request.
export default function AdminMediaPage({
  searchParams,
}: PageProps<"/admin/media">) {
  return <MediaView searchParams={searchParams} />;
}
