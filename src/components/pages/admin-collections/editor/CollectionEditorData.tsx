import { CollectionForm } from "./CollectionForm";
import { DeleteCollection } from "./DeleteCollection";
import { pageData } from "@/lib/admin/page-data";
import {
  EMPTY_COLLECTION,
  toCollectionForm,
} from "@/lib/admin/products/collection-form";
import { collectionHref } from "@/lib/admin/products/product-tools-href";
import { requirePermission } from "@/lib/admin/require-permission";
import { staffData } from "@/lib/admin/staff-data";
import { uiText } from "@/lib/admin/ui-text";
import { getDictionary } from "@/lib/i18n/get-dictionary";
import { collectionSchema } from "@/validations/api/admin/collection-schemas";
import type { CollectionEditorViewProps } from "@/types/components/pages/admin-product-tools";

export async function CollectionEditorData({
  params,
}: CollectionEditorViewProps) {
  const id = params ? (await params).id : null;
  const [staff, admin, { collections: t }, result] = await Promise.all([
    requirePermission(
      id ? "categories.view" : "categories.create",
      id ? collectionHref(id) : "/admin/collections/new",
    ),
    getDictionary("admin"),
    getDictionary("adminProductTools"),
    id
      ? staffData(
          { method: "GET", path: `/admin/collections/${id}` },
          collectionSchema,
        )
      : null,
  ]);
  const saved = result && pageData(result, "Collection");
  const ui = uiText(admin);
  return (
    <>
      <CollectionForm
        saved={saved && { id: saved.id, version: saved.version }}
        initial={saved ? toCollectionForm(saved) : EMPTY_COLLECTION}
        canSave={!saved || staff.permissions.includes("categories.edit")}
        picker={admin.picker}
        t={t}
        ui={ui}
      />
      {saved && staff.permissions.includes("categories.delete") ? (
        <DeleteCollection id={saved.id} t={t} ui={ui} />
      ) : null}
    </>
  );
}
