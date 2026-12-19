import type { Metadata } from "next";
import { Suspense } from "react";

import { ProductView } from "@/components/pages/product";
import { ProductDetailSkeleton } from "@/components/shared/skeleton";
import { buildMetadata } from "@/lib/seo/build-metadata";
import { getProductCached } from "@/services/catalog/get-product-cached";
import { getProductIndexCached } from "@/services/catalog/get-product-index-cached";

// Every product is prerendered; colour and size are read from the URL in the browser.
export async function generateStaticParams() {
  const index = await getProductIndexCached();
  return index.ok ? index.data.map(({ slug }) => ({ slug })) : [];
}

export async function generateMetadata({
  params,
}: PageProps<"/p/[slug]">): Promise<Metadata> {
  const { slug } = await params;
  const result = await getProductCached(slug);
  if (!result.ok) return {};
  const { name, description, seoTitle, seoDescription, colours } = result.data;
  return buildMetadata({
    path: `/p/${slug}`,
    title: seoTitle ?? name,
    description: seoDescription ?? description,
    image: colours[0]?.images[0],
  });
}

// The slug is read inside Suspense so a product added after the build gets the prebuilt page
// frame at once and its own cached page afterwards (ISR with Cache Components, plan 19).
export default function ProductPage({ params }: PageProps<"/p/[slug]">) {
  return (
    <Suspense
      fallback={
        <ProductDetailSkeleton className="mx-auto max-w-page px-gutter pt-4 pb-section" />
      }
    >
      {params.then(({ slug }) => (
        <ProductView slug={slug} />
      ))}
    </Suspense>
  );
}
