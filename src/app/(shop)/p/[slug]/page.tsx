import type { Metadata } from "next";
import { ProductView } from "@/components/pages/product";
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

export default async function ProductPage({ params }: PageProps<"/p/[slug]">) {
  const { slug } = await params;
  return <ProductView slug={slug} />;
}
