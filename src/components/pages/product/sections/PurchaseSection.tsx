import { TrackEvent } from "@/components/features/analytics";
import { PurchasePanel } from "@/components/pages/product/purchase";
import { JsonLd } from "@/components/shared/json-ld";
import { productBasket } from "@/lib/analytics/product-basket";
import { getDictionary } from "@/lib/i18n/get-dictionary";
import { productJsonLd } from "@/lib/seo/json-ld/product";
import { getProductAvailabilityCached } from "@/services/catalog/get-product-availability-cached";
import { getBrand } from "@/services/content/get-brand";
import type { ProductSectionProps } from "@/types/components/pages/product";

// Price and stock, cached on their own for about a minute (D-068), for the buy box and the Product
// JSON-LD. If they cannot load, the pickers still work and no offer is published.
export async function PurchaseSection({ product }: ProductSectionProps) {
  const [result, t, catalog, cart, brand] = await Promise.all([
    getProductAvailabilityCached(product.slug, product.id),
    getDictionary("product"),
    getDictionary("catalog"),
    getDictionary("cart"),
    getBrand(),
  ]);
  const availability = result.ok ? result.data : [];
  const { colours, sizes, skus } = product;
  return (
    <>
      <JsonLd data={productJsonLd(product, availability, brand.name)} />
      <TrackEvent
        event={{
          name: "view_item",
          params: productBasket(product, availability),
        }}
      />
      <PurchasePanel
        data={{ colours, sizes, skus, availability }}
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
          cart: {
            adding: cart.adding,
            chooseSize: cart.chooseSize,
            qtyLimit: cart.qtyLimit,
            soldOut: cart.soldOut,
            bagFull: cart.bagFull,
            failed: cart.failed,
          },
        }}
      />
    </>
  );
}
