import type { Metadata } from "next";
import { Suspense } from "react";

import { CollectionView } from "@/components/pages/collection";
import { ProductGridSkeleton } from "@/components/shared/skeleton";
import { getDictionary } from "@/lib/i18n/get-dictionary";
import { buildMetadata } from "@/lib/seo/build-metadata";
import { getCollectionsCached } from "@/services/catalog/get-collections-cached";

export async function generateMetadata({
  params,
}: PageProps<"/collections/[id]">): Promise<Metadata> {
  const { id } = await params;
  const [result, seo] = await Promise.all([
    getCollectionsCached(),
    getDictionary("seo"),
  ]);
  const name = result.ok && result.data.find((one) => one.id === id)?.name;
  if (!name) return {};
  return buildMetadata({
    path: `/collections/${id}`,
    title: name,
    description: seo.siteDescription,
  });
}

// Products staff put together (D-329): a static frame, cached data inside; staff can add one at any
// time, so nothing is made at build time.
export default function CollectionPage({
  params,
  searchParams,
}: PageProps<"/collections/[id]">) {
  return (
    <Suspense
      fallback={
        <ProductGridSkeleton className="mx-auto max-w-page px-gutter py-section" />
      }
    >
      {params.then(({ id }) => (
        <CollectionView id={id} searchParams={searchParams} />
      ))}
    </Suspense>
  );
}
