import { CollectionEditorView } from "@/components/pages/admin-collections";
import { adminPageTitle } from "@/lib/admin/admin-page-title";

export const generateMetadata = () => adminPageTitle("collectionTitle");

// One collection: dynamic per request.
export default function AdminCollectionEditorPage({
  params,
}: PageProps<"/admin/collections/[id]">) {
  return <CollectionEditorView params={params} />;
}
