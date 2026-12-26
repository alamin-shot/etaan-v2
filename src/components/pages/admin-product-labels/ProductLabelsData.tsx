import { ProductLabel } from "./ProductLabel";
import { PrintBar } from "@/components/shared/admin/print";
import { TabLinks } from "@/components/ui/tabs";
import { PRODUCT_LABELS_MAX } from "@/constants/admin/product-tools";
import { pageData } from "@/lib/admin/page-data";
import { productEditorHref } from "@/lib/admin/products/editor-values";
import { labelList } from "@/lib/admin/products/label-list";
import { productLabelsHref } from "@/lib/admin/products/product-tools-href";
import { requirePermission } from "@/lib/admin/require-permission";
import { staffData } from "@/lib/admin/staff-data";
import { getDictionary } from "@/lib/i18n/get-dictionary";
import { fill } from "@/lib/text/fill";
import { getStoreDetails } from "@/services/content/get-store-details";
import { productOptionsSchema } from "@/validations/api/admin/product-bulk-schemas";
import { adminProductDetailSchema } from "@/validations/api/admin/product-editor-schemas";
import type { ProductLabelsViewProps } from "@/types/components/pages/admin-product-tools";

export async function ProductLabelsData(props: ProductLabelsViewProps) {
  const { id } = await props.params;
  const perPiece = (await props.searchParams).copies === "stock";
  await requirePermission("products.view", productLabelsHref(id));
  const [{ labels: t }, store, options, result] = await Promise.all([
    getDictionary("adminProductTools"),
    getStoreDetails(),
    staffData(
      { method: "GET", path: "/admin/products/options" },
      productOptionsSchema,
    ),
    staffData(
      { method: "GET", path: `/admin/products/${id}` },
      adminProductDetailSchema,
    ),
  ]);
  const product = pageData(result, "Product");
  const { labels, cut } = labelList(product, perPiece);
  const colours = options.ok ? options.data.colours : [];
  const colourName = (code: string) =>
    colours.find(({ value }) => value === code)?.label ?? code;
  return (
    <>
      <PrintBar
        backHref={productEditorHref(id)}
        backLabel={t.back}
        print={labels.length ? t.print : undefined}
      />
      <div className="flex flex-col items-start gap-3 print:hidden">
        <h1 className="text-lg font-bold">
          {fill(t.heading, { name: product.name })}
        </h1>
        <TabLinks
          label={t.amount}
          value={perPiece ? "stock" : "one"}
          items={[
            { id: "one", label: t.one, href: productLabelsHref(id) },
            {
              id: "stock",
              label: t.stock,
              href: productLabelsHref(id, "stock"),
            },
          ]}
        />
        <p className="text-sm text-fg-muted">
          {labels.length ? fill(t.count, { count: labels.length }) : t.none}
        </p>
        {cut ? (
          <p role="alert" className="text-sm text-danger">
            {fill(t.cut, { max: PRODUCT_LABELS_MAX })}
          </p>
        ) : null}
      </div>
      <div className="flex flex-wrap gap-3 print:block">
        {labels.map(({ key, colour, size, code }) => (
          <ProductLabel
            key={key}
            product={product}
            options={`${colourName(colour)} · ${size}`}
            code={code}
            store={store.name}
          />
        ))}
      </div>
    </>
  );
}
