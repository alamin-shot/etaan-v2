import { HomeEditorView } from "@/components/pages/admin-content";
import { adminPageTitle } from "@/lib/admin/admin-page-title";

export const generateMetadata = () => adminPageTitle("homePageTitle");

// The home page's sections (plan 24 H): dynamic per request.
export default function AdminHomeEditorPage() {
  return <HomeEditorView />;
}
