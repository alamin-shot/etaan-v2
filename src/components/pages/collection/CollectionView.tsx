import { Suspense } from "react";
import { notFound } from "next/navigation";

import { Breadcrumbs } from "@/components/shared/breadcrumbs";
import { JsonLd } from "@/components/shared/json-ld";
import { DensityToggle, ListingResults } from "@/components/shared/listing";
import { ProductGridSkeleton } from "@/components/shared/skeleton";
import { SEARCH_DEFAULT_SORT } from "@/constants/catalog/listing";
import { PRODUCT_SORTS } from "@/constants/catalog/product-sorts";
import { listingLabels } from "@/lib/catalog/listing-labels";
import { getDictionary } from "@/lib/i18n/get-dictionary";
import { breadcrumbListJsonLd } from "@/lib/seo/json-ld/breadcrumb-list";
import { getCollectionsCached } from "@/services/catalog/get-collections-cached";
import type { CollectionViewProps } from "@/types/components/pages/collection";

// /collections/<id> (D-329): the look of a category page, in the order staff chose ("relevance").
export async function CollectionView({
  id,
  searchParams,
}: CollectionViewProps) {
  const [result, t, common] = await Promise.all([
    getCollectionsCached(),
    getDictionary("catalog"),
    getDictionary("common"),
  ]);
  if (!result.ok) throw new Error(`Collections ${result.error.code}`);
  const name = result.data.find((one) => one.id === id)?.name;
  if (!name) notFound();
  const crumbs = [{ label: t.home, href: "/" as const }, { label: name }];
  return (
    <div className="mx-auto flex max-w-page flex-col gap-4 px-gutter pt-4 pb-section">
      <header className="flex flex-col gap-3">
        <JsonLd data={breadcrumbListJsonLd(crumbs)} />
        <div className="flex min-h-11 flex-wrap items-center justify-between gap-x-3 gap-y-2">
          <Breadcrumbs label={t.breadcrumb} items={crumbs} />
          <Suspense fallback={<div className="h-11 w-28" aria-hidden="true" />}>
            <DensityToggle
              defaultSort={SEARCH_DEFAULT_SORT}
              labels={listingLabels(t, common)}
            />
          </Suspense>
        </div>
        <h1 className="text-2xl font-bold caps">{name}</h1>
      </header>
      <Suspense fallback={<ProductGridSkeleton count={8} />}>
        <ListingResults
          defaultSort={SEARCH_DEFAULT_SORT}
          sorts={PRODUCT_SORTS}
          searchParams={searchParams}
          collection={id}
          basePath={`/collections/${id}`}
          listName={name}
        />
      </Suspense>
    </div>
  );
}
