import { notFound } from "next/navigation";

import { EditorHeader } from "@/components/pages/admin-product-editor/EditorHeader";
import { ProductEditor } from "@/components/pages/admin-product-editor/editor/ProductEditor";
import { AuditTimeline } from "@/components/shared/admin";
import { EDITOR_TABS } from "@/constants/admin/products";
import {
  emptyProductForm,
  productEditorHref,
  toFormValues,
} from "@/lib/admin/products/editor-values";
import { requirePermission } from "@/lib/admin/require-permission";
import { staffData } from "@/lib/admin/staff-data";
import { getDictionary } from "@/lib/i18n/get-dictionary";
import { auditListSchema } from "@/validations/api/admin/audit-schemas";
import { productOptionsSchema } from "@/validations/api/admin/product-bulk-schemas";
import { adminProductDetailSchema } from "@/validations/api/admin/product-editor-schemas";
import type { ProductEditorViewProps } from "@/types/components/pages/admin-product-editor";

// New (`/admin/products/new`) or edit (`/admin/products/{id}`) a product (plan 17 §1, D-262). Data loads on
// the server in parallel; the form is one client leaf. History needs audit.view.
export async function ProductEditorView({ params }: ProductEditorViewProps) {
  const id = params ? (await params).id : null;
  const [staff, t] = await Promise.all([
    requirePermission(
      id ? "products.view" : "products.create",
      id ? productEditorHref(id) : "/admin/products/new",
    ),
    getDictionary("admin"),
  ]);
  const showHistory = id !== null && staff.permissions.includes("audit.view");
  const [options, product, audit] = await Promise.all([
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
    showHistory
      ? staffData(
          {
            method: "GET",
            path: "/admin/audit",
            query: { entityId: id, pageSize: 50 },
          },
          auditListSchema,
        )
      : null,
  ]);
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
          audit?.ok ? (
            <AuditTimeline entries={audit.data.items} t={t} />
          ) : undefined
        }
        t={t}
      />
    </div>
  );
}
