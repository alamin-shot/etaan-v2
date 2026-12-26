import { SizeGuideEditorView } from "@/components/pages/admin-content";
import { adminPageTitle } from "@/lib/admin/admin-page-title";

export const generateMetadata = () => adminPageTitle("sizeGuideTitle");

// One size guide (plan 24 H): dynamic per request.
export default function AdminSizeGuideEditorPage({
  params,
}: PageProps<"/admin/content/size-guides/[id]">) {
  return <SizeGuideEditorView params={params} />;
}
