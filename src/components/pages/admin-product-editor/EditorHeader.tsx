import { StatusBadge } from "@/components/shared/admin/list";
import { Button } from "@/components/ui/button";
import { Icon } from "@/components/ui/icon";
import { productsHref } from "@/lib/admin/products/products-href";
import type { EditorHeaderProps } from "@/types/components/pages/admin-product-editor";

// Back to the list, the product's name (or "New product") and its status.
export function EditorHeader({ product, t }: EditorHeaderProps) {
  return (
    <div className="flex flex-col gap-2">
      <Button
        href={productsHref({})}
        variant="link"
        size="sm"
        iconLeft={<Icon name="chevron-left" />}
        className="self-start"
      >
        {t.productEditor.back}
      </Button>
      <div className="flex flex-wrap items-center gap-3">
        <h1 className="text-2xl font-bold">
          {product ? product.name : t.productEditor.newHeading}
        </h1>
        {product ? (
          <StatusBadge
            status={product.status}
            label={t.productStatus[product.status]}
          />
        ) : null}
      </div>
    </div>
  );
}
