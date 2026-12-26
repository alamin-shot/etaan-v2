import { PageEditorView } from "@/components/pages/admin-content";
import { adminPageTitle } from "@/lib/admin/admin-page-title";

export const generateMetadata = () => adminPageTitle("contentPageTitle");

// One information page (plan 24 H): dynamic per request.
export default function AdminPageEditorPage({
  params,
}: PageProps<"/admin/content/pages/[page]">) {
  return <PageEditorView params={params} />;
}
