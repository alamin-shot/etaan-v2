import type { Metadata } from "next";
import { ProductView } from "@/components/pages/product";
import { getLocale } from "@/lib/i18n/get-locale";
import { buildMetadata } from "@/lib/seo/build-metadata";
import { getProductCached } from "@/services/catalog/get-product-cached";
import { getProductIndexCached } from "@/services/catalog/get-product-index-cached";

// Every product is prerendered per language; colour and size are read from the URL in the browser.
export async function generateStaticParams() {
  const index = await getProductIndexCached();
  return index.ok ? index.data.map(({ slug }) => ({ slug })) : [];
}

export async function generateMetadata({
  params,
}: PageProps<"/[locale]/p/[slug]">): Promise<Metadata> {
  const [locale, { slug }] = await Promise.all([getLocale(), params]);
  const result = await getProductCached(slug, locale);
  if (!result.ok) return {};
  const { name, description, colours } = result.data;
  return buildMetadata({
    locale,
    path: `/p/${slug}`,
    title: name,
    description,
    image: colours[0]?.images[0],
  });
}

export default async function ProductPage({
  params,
}: PageProps<"/[locale]/p/[slug]">) {
  const [locale, { slug }] = await Promise.all([getLocale(), params]);
  return <ProductView slug={slug} locale={locale} />;
}
