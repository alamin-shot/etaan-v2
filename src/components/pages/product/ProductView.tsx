import { notFound } from "next/navigation";

import { ProductGallery } from "./gallery";
import { InfoRows } from "./sections/InfoRows";
import { ProductDescription } from "./sections/ProductDescription";
import { PurchaseSection } from "./sections/PurchaseSection";
import { RelatedProducts } from "./sections/RelatedProducts";
import { Breadcrumbs } from "@/components/shared/breadcrumbs";
import { JsonLd } from "@/components/shared/json-ld";
import { productBreadcrumbs } from "@/lib/catalog/product-breadcrumbs";
import { getDictionary } from "@/lib/i18n/get-dictionary";
import { breadcrumbListJsonLd } from "@/lib/seo/json-ld/breadcrumb-list";
import { getProductCached } from "@/services/catalog/get-product-cached";
import type { ProductViewProps } from "@/types/components/pages/product";

// /p/<slug>: photos left, buy box right (sticky), related products below (reference §7). Unknown
// slugs are stopped by the proxy (D-219); other failures go to the error boundary.
export async function ProductView({ slug, locale }: ProductViewProps) {
  const [result, t, catalog, common] = await Promise.all([
    getProductCached(slug, locale),
    getDictionary(locale, "product"),
    getDictionary(locale, "catalog"),
    getDictionary(locale, "common"),
  ]);
  if (!result.ok) {
    if (result.error.status === 404) notFound();
    throw new Error(`Product ${result.error.code}`);
  }
  const product = result.data;
  const crumbs = productBreadcrumbs(product, locale, catalog.home);
  const { previous, next, slide } = catalog;
  const { fullScreen, zoomIn, zoomOut } = t;
  const viewer = { close: common.close, fullScreen, zoomIn, zoomOut };
  return (
    <div className="mx-auto flex max-w-page flex-col gap-section px-gutter pt-4 pb-section">
      <JsonLd data={breadcrumbListJsonLd(crumbs)} />
      <article className="flex flex-col gap-4">
        <Breadcrumbs label={catalog.breadcrumb} items={crumbs} />
        <div className="grid gap-6 md:grid-cols-[55fr_45fr] md:gap-10">
          <ProductGallery
            colours={product.colours}
            label={t.gallery}
            locale={locale}
            labels={{ previous, next, slide, ...viewer }}
          />
          <div className="flex min-w-0 flex-col gap-6 md:sticky md:top-20 md:self-start">
            <header className="flex flex-col gap-1">
              <h1 className="text-xl font-bold caps">{product.name}</h1>
              {product.fit ? (
                <p className="text-xs caps text-fg-muted">
                  {product.fit.label}
                </p>
              ) : null}
            </header>
            <PurchaseSection product={product} locale={locale} />
            <ProductDescription product={product} locale={locale} />
            <InfoRows product={product} locale={locale} />
          </div>
        </div>
      </article>
      <RelatedProducts product={product} locale={locale} />
    </div>
  );
}
