import { EditorTitle } from "@/components/shared/admin/EditorTitle";
import { StatusBadge } from "@/components/shared/admin/list";
import { productsHref } from "@/lib/admin/products/products-href";
import type { EditorHeaderProps } from "@/types/components/pages/admin-product-editor";

// Back to the list, the product's name (or "New product") and its status.
export function EditorHeader({ product, t }: EditorHeaderProps) {
  return (
    <EditorTitle
      backHref={productsHref({})}
      backLabel={t.productEditor.back}
      title={product ? product.name : t.productEditor.newHeading}
    >
      {product ? (
        <StatusBadge
          status={product.status}
          label={t.productStatus[product.status]}
        />
      ) : null}
    </EditorTitle>
  );
}
