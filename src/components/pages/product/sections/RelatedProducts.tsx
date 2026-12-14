import { ProductRail } from "@/components/shared/product-rail";
import { productCardLabels } from "@/lib/catalog/product-card-labels";
import { getDictionary } from "@/lib/i18n/get-dictionary";
import { getRelatedProductsCached } from "@/services/catalog/get-related-products-cached";
import type { ProductSectionProps } from "@/types/components/pages/product";

// "You may also like"; hidden when it cannot load.
export async function RelatedProducts({
  product,
  locale,
}: ProductSectionProps) {
  const [related, t, catalog] = await Promise.all([
    getRelatedProductsCached(product.slug, locale),
    getDictionary(locale, "product"),
    getDictionary(locale, "catalog"),
  ]);
  if (!related.ok) return null;
  const { previous, next, slide } = catalog;
  return (
    <ProductRail
      title={t.related}
      products={related.data}
      locale={locale}
      labels={productCardLabels(catalog)}
      carouselLabels={{ previous, next, slide }}
    />
  );
}
