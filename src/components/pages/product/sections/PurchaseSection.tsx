import { PurchasePanel } from "@/components/pages/product/purchase";
import { JsonLd } from "@/components/shared/json-ld";
import { getDictionary } from "@/lib/i18n/get-dictionary";
import { productJsonLd } from "@/lib/seo/json-ld/product";
import { getProductAvailabilityCached } from "@/services/catalog/get-product-availability-cached";
import type { ProductSectionProps } from "@/types/components/pages/product";

// Price and stock, cached on their own for about a minute (D-068), for the buy box and the Product
// JSON-LD. If they cannot load, the pickers still work and no offer is published.
export async function PurchaseSection({
  product,
  locale,
}: ProductSectionProps) {
  const [result, t, catalog] = await Promise.all([
    getProductAvailabilityCached(product.slug, product.id),
    getDictionary(locale, "product"),
    getDictionary(locale, "catalog"),
  ]);
  const availability = result.ok ? result.data : [];
  const { colours, sizes, skus } = product;
  return (
    <>
      <JsonLd data={productJsonLd(product, availability, locale)} />
      <PurchasePanel
        data={{ colours, sizes, skus, availability }}
        locale={locale}
        labels={{
          colour: t.colour,
          selectSize: t.selectSize,
          sizeGuide: t.sizeGuide,
          addToBag: t.addToBag,
          soldOut: t.soldOut,
          sizeSoldOut: t.sizeSoldOut,
          lowStock: t.lowStock,
          priceUnavailable: t.priceUnavailable,
          price: { current: catalog.priceNow, original: catalog.priceWas },
        }}
      />
    </>
  );
}
