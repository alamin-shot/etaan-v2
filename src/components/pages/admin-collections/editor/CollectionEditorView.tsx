import { CollectionEditorData } from "./CollectionEditorData";
import { EditorSkeleton, ModulePage } from "@/components/shared/admin";
import { collectionsHref } from "@/lib/admin/products/product-tools-href";
import { getDictionary } from "@/lib/i18n/get-dictionary";
import type { CollectionEditorViewProps } from "@/types/components/pages/admin-product-tools";

// /admin/collections/new and /admin/collections/{id}
export async function CollectionEditorView({
  params,
}: CollectionEditorViewProps) {
  const { collections: t } = await getDictionary("adminProductTools");
  return (
    <ModulePage
      title={params ? t.form.title : t.new}
      back={{ href: collectionsHref(), label: t.back }}
      skeleton={<EditorSkeleton />}
      narrow
    >
      <CollectionEditorData params={params} />
    </ModulePage>
  );
}
