import type { Metadata } from "next";
import { CategoryView } from "@/components/pages/category";
import { categoryPaths } from "@/lib/catalog/category-paths";
import { buildMetadata } from "@/lib/seo/build-metadata";
import { getCategoryCached } from "@/services/catalog/get-category-cached";
import { getCategoryTreeCached } from "@/services/catalog/get-category-tree-cached";

// Every category is prerendered; filters stream into a Suspense hole (D-067).
export async function generateStaticParams() {
  const tree = await getCategoryTreeCached();
  return tree.ok
    ? categoryPaths(tree.data).map((path) => ({ slug: path.split("/") }))
    : [];
}

export async function generateMetadata({
  params,
}: PageProps<"/c/[...slug]">): Promise<Metadata> {
  const { slug } = await params;
  const path = slug.join("/");
  const result = await getCategoryCached(path);
  if (!result.ok) return {};
  const { name, description, seoTitle, seoDescription } = result.data.category;
  return buildMetadata({
    path: `/c/${path}`,
    title: seoTitle || name,
    description: seoDescription || description,
  });
}

export default async function CategoryPage({
  params,
  searchParams,
}: PageProps<"/c/[...slug]">) {
  const { slug } = await params;
  return <CategoryView path={slug.join("/")} searchParams={searchParams} />;
}
