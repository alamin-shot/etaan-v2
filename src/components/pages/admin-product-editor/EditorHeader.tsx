import { EditorTitle } from "@/components/shared/admin/EditorTitle";
import { PrintLink } from "@/components/shared/admin/PrintLink";
import { StatusBadge } from "@/components/shared/admin/list";
import { productLabelsHref } from "@/lib/admin/products/product-tools-href";
import { productsHref } from "@/lib/admin/products/products-href";
import { getDictionary } from "@/lib/i18n/get-dictionary";
import type { EditorHeaderProps } from "@/types/components/pages/admin-product-editor";

// Back to the list, the product's name (or "New product") and its status.
export async function EditorHeader(props: EditorHeaderProps) {
  const { product, labels, t } = props;
  const tools = await getDictionary("adminProductTools");
  return (
    <EditorTitle
      backHref={productsHref({})}
      backLabel={t.productEditor.back}
      title={product ? product.name : t.productEditor.newHeading}
    >
      {product ? (
        <>
          <StatusBadge
            status={product.status}
            label={t.productStatus[product.status]}
          />
          {labels ? (
            <PrintLink href={productLabelsHref(product.id)}>
              {tools.labels.open}
            </PrintLink>
          ) : null}
        </>
      ) : null}
    </EditorTitle>
  );
}
