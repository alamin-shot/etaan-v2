import { MenuEditorView } from "@/components/pages/admin-content";
import { adminPageTitle } from "@/lib/admin/admin-page-title";

export const generateMetadata = () => adminPageTitle("menuTitle");

// The shop's menu and footer links (plan 26 C): dynamic per request.
export default function AdminMenuPage({
  searchParams,
}: PageProps<"/admin/content/menu">) {
  return <MenuEditorView searchParams={searchParams} />;
}
