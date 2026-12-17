import { AdminNotFoundView } from "@/components/pages/admin-errors";
import { adminPageTitle } from "@/lib/admin/admin-page-title";

export const generateMetadata = () => adminPageTitle("notFoundTitle");

// Static admin 404; proxy.ts returns its HTML with status 404 for unknown admin URLs.
export default function AdminPageNotFound() {
  return <AdminNotFoundView />;
}
