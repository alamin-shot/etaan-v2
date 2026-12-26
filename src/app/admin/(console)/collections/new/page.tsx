import { CollectionEditorView } from "@/components/pages/admin-collections";
import { adminPageTitle } from "@/lib/admin/admin-page-title";

export const generateMetadata = () => adminPageTitle("collectionNewTitle");

// A new collection.
export default function AdminCollectionEditorPage() {
  return <CollectionEditorView />;
}
