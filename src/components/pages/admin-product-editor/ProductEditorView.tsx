import { notFound } from "next/navigation";
import { Suspense } from "react";

import { EditorHeader } from "@/components/pages/admin-product-editor/EditorHeader";
import { ProductEditor } from "@/components/pages/admin-product-editor/editor/ProductEditor";
import { SavedPanels } from "@/components/pages/admin-product-editor/SavedPanels";
import { Panel } from "@/components/shared/admin";
import { ItemHistory } from "@/components/shared/admin/ItemHistory";
import { Skeleton } from "@/components/ui/skeleton";
import { EDITOR_TABS } from "@/constants/admin/products";
import { editorAccess, editorAdds } from "@/lib/admin/products/editor-access";
import {
  productEditorHref,
  toFormValues,
} from "@/lib/admin/products/editor-values";
import { emptyProductForm } from "@/lib/admin/products/empty-product-form";
import { requirePermission } from "@/lib/admin/require-permission";
import { staffData } from "@/lib/admin/staff-data";
import { getDictionary } from "@/lib/i18n/get-dictionary";
import { productOptionsSchema } from "@/validations/api/admin/product-bulk-schemas";
import { adminProductDetailSchema } from "@/validations/api/admin/product-editor-schemas";
import type { ProductEditorViewProps } from "@/types/components/pages/admin-product-page";

// New (`/admin/products/new`) or edit (`/admin/products/{id}`) a product (plan 17 §1, D-262). The
// permission check and the data load side by side (the backend checks the token itself); a refusal
// wins. The form is one client leaf. History needs audit.view and streams on its own.
export async function ProductEditorView({ params }: ProductEditorViewProps) {
  const id = params ? (await params).id : null;
  const [staff, t, options, product] = await Promise.all([
    requirePermission(
      id ? "products.view" : "products.create",
      id ? productEditorHref(id) : "/admin/products/new",
    ),
    getDictionary("admin"),
    staffData(
      { method: "GET", path: "/admin/products/options" },
      productOptionsSchema,
    ),
    id
      ? staffData(
          { method: "GET", path: `/admin/products/${id}` },
          adminProductDetailSchema,
        )
      : null,
  ]);
  const showHistory = id !== null && staff.permissions.includes("audit.view");
  if (product && !product.ok && product.error.status === 404) notFound();
  if (product && !product.ok)
    throw new Error(`Product failed: ${product.error.code}`);
  if (!options.ok) throw new Error(`Options failed: ${options.error.code}`);
  const saved = product?.data ?? null;
  const can = editorAccess(staff.permissions);
  return (
    <div className="flex flex-col gap-5">
      <EditorHeader product={saved} labels={can.planned} t={t} />
      <ProductEditor
        key={saved?.id ?? "new"}
        productId={saved?.id ?? null}
        version={saved?.version ?? 1}
        name={saved?.name ?? ""}
        initial={saved ? toFormValues(saved) : emptyProductForm()}
        options={options.data}
        add={await editorAdds()}
        tabs={
          showHistory
            ? EDITOR_TABS
            : EDITOR_TABS.filter((tab) => tab !== "history")
        }
        can={can}
        deletable={saved?.deletable ?? false}
        shopHref={saved?.status === "active" ? `/p/${saved.slug}` : null}
        history={
          showHistory ? (
            <Panel id="editor-history" title={t.productEditor.tabs.history}>
              <Suspense fallback={<Skeleton className="m-5 h-24" />}>
                <ItemHistory entityId={id} />
              </Suspense>
            </Panel>
          ) : undefined
        }
        t={t}
      />
      {saved ? (
        <SavedPanels
          product={saved}
          permissions={staff.permissions}
          admin={t}
        />
      ) : null}
    </div>
  );
}
