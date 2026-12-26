import { ContentHubView } from "@/components/pages/admin-content";
import { adminPageTitle } from "@/lib/admin/admin-page-title";

export const generateMetadata = () => adminPageTitle("contentTitle");

// What can be edited (plan 24 H): dynamic per request.
export default function AdminContentHubPage() {
  return <ContentHubView />;
}
