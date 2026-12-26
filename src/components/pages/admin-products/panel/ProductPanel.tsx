import { Facts } from "@/components/shared/admin";
import { ProductThumb } from "@/components/shared/admin/product/ProductThumb";
import { StatusBadge } from "@/components/shared/admin/list";
import { Button } from "@/components/ui/button";
import { productEditorHref } from "@/lib/admin/products/editor-values";
import { requireStaff } from "@/lib/admin/require-staff";
import { staffData } from "@/lib/admin/staff-data";
import { formatMoney } from "@/lib/money/format-money";
import { adminProductDetailSchema } from "@/validations/api/admin/product-editor-schemas";
import type { PanelContentProps } from "@/types/components/shared/admin-side-panel";

// A product beside the list: photo, prices, and the stock of every colour and size.
export async function ProductPanel({ id, admin, t }: PanelContentProps) {
  const [, result] = await Promise.all([
    requireStaff(productEditorHref(id)),
    staffData(
      { method: "GET", path: `/admin/products/${id}` },
      adminProductDetailSchema,
    ),
  ]);
  if (!result.ok) return <p role="alert">{t.failed}</p>;
  const { name, status, price, compareAtPrice, photos, stock } = result.data;
  const [photo] = photos;
  return (
    <>
      <div className="flex items-start gap-4">
        <ProductThumb
          row={{ image: photo ? { src: photo.url } : null, eager: true }}
        />
        <div className="flex min-w-0 flex-col items-start gap-2">
          <p className="text-lg font-semibold">{name}</p>
          <StatusBadge status={status} label={admin.productStatus[status]} />
        </div>
      </div>
      <Facts
        items={[
          {
            label: t.price,
            value: (
              <>
                {formatMoney(price)}{" "}
                {compareAtPrice ? <s>{formatMoney(compareAtPrice)}</s> : null}
              </>
            ),
          },
        ]}
      />
      <section className="flex flex-col gap-2">
        <h3 className="text-sm font-semibold">{t.stock}</h3>
        <Facts
          items={stock.map(({ colour, size, qty }) => ({
            label: `${colour} · ${size}`,
            value: qty,
          }))}
        />
      </section>
      <Button href={productEditorHref(id)} prefetch={false} variant="outline">
        {t.full}
      </Button>
    </>
  );
}
