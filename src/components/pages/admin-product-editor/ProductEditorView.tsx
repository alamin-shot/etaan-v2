import { notFound } from "next/navigation";
import { Suspense } from "react";

import { EditorHeader } from "@/components/pages/admin-product-editor/EditorHeader";
import { ProductEditor } from "@/components/pages/admin-product-editor/editor/ProductEditor";
import { ProductHistory } from "@/components/pages/admin-product-editor/ProductHistory";
import { Panel } from "@/components/shared/admin";
import { Skeleton } from "@/components/ui/skeleton";
import { EDITOR_TABS } from "@/constants/admin/products";
import {
  emptyProductForm,
  productEditorHref,
  toFormValues,
} from "@/lib/admin/products/editor-values";
import { requirePermission } from "@/lib/admin/require-permission";
import { staffData } from "@/lib/admin/staff-data";
import { getDictionary } from "@/lib/i18n/get-dictionary";
import { productOptionsSchema } from "@/validations/api/admin/product-bulk-schemas";
import { adminProductDetailSchema } from "@/validations/api/admin/product-editor-schemas";
import type { ProductEditorViewProps } from "@/types/components/pages/admin-product-editor";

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
  const can = {
    edit: staff.permissions.includes("products.edit"),
    create: staff.permissions.includes("products.create"),
    delete: staff.permissions.includes("products.delete"),
    stock: staff.permissions.includes("inventory.edit"),
  };
  return (
    <div className="flex flex-col gap-5">
      <EditorHeader product={saved} t={t} />
      <ProductEditor
        key={saved?.id ?? "new"}
        productId={saved?.id ?? null}
        version={saved?.version ?? 1}
        name={saved?.name ?? ""}
        initial={saved ? toFormValues(saved) : emptyProductForm()}
        options={options.data}
        tabs={
          showHistory
            ? EDITOR_TABS
            : EDITOR_TABS.filter((tab) => tab !== "history")
        }
        can={can}
        deletable={saved?.deletable ?? false}
        history={
          showHistory ? (
            <Panel id="editor-history" title={t.productEditor.tabs.history}>
              <Suspense fallback={<Skeleton className="m-5 h-24" />}>
                <ProductHistory productId={id} />
              </Suspense>
            </Panel>
          ) : undefined
        }
        t={t}
      />
    </div>
  );
}
