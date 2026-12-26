import { AnnouncementView } from "@/components/pages/admin-content";
import { adminPageTitle } from "@/lib/admin/admin-page-title";

export const generateMetadata = () => adminPageTitle("announcementTitle");

// The announcement bar (plan 24 H): dynamic per request.
export default function AdminAnnouncementPage() {
  return <AnnouncementView />;
}
