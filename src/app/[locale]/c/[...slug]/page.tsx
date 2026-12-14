import type { Metadata } from "next";
import { CategoryView } from "@/components/pages/category";
import { LOCALES } from "@/constants/locales";
import { categoryPaths } from "@/lib/catalog/category-paths";
import { isLocale } from "@/lib/i18n/is-locale";
import { getLocale } from "@/lib/i18n/get-locale";
import { buildMetadata } from "@/lib/seo/build-metadata";
import { getCategoryCached } from "@/services/catalog/get-category-cached";
import { getCategoryTreeCached } from "@/services/catalog/get-category-tree-cached";
import type { CategoryStaticParamsInput } from "@/types/routes/category";

// Every category is prerendered per language; filters stream into a Suspense hole (D-067).
export async function generateStaticParams({
  params,
}: CategoryStaticParamsInput) {
  const locale = isLocale(params.locale) ? params.locale : LOCALES[0];
  const tree = await getCategoryTreeCached(locale);
  return tree.ok
    ? categoryPaths(tree.data).map((path) => ({ slug: path.split("/") }))
    : [];
}

export async function generateMetadata({
  params,
}: PageProps<"/[locale]/c/[...slug]">): Promise<Metadata> {
  const [locale, { slug }] = await Promise.all([getLocale(), params]);
  const path = slug.join("/");
  const result = await getCategoryCached(path, locale);
  if (!result.ok) return {};
  const { name, description } = result.data.category;
  return buildMetadata({
    locale,
    path: `/c/${path}`,
    title: name,
    description,
  });
}

export default async function CategoryPage({
  params,
  searchParams,
}: PageProps<"/[locale]/c/[...slug]">) {
  const [locale, { slug }] = await Promise.all([getLocale(), params]);
  return (
    <CategoryView
      path={slug.join("/")}
      locale={locale}
      searchParams={searchParams}
    />
  );
}
