import type { Metadata } from "next";
import { Suspense } from "react";

import { CategoryView } from "@/components/pages/category";
import { ProductGridSkeleton } from "@/components/shared/skeleton";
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
  const { name, description, seoTitle, seoDescription, image } =
    result.data.category;
  return buildMetadata({
    path: `/c/${path}`,
    title: seoTitle || name,
    description: seoDescription || description,
    image: image ?? undefined,
  });
}

// The path is read inside Suspense so a category added after the build gets the prebuilt page
// frame at once and its own cached page afterwards (ISR with Cache Components, plan 19).
export default function CategoryPage({
  params,
  searchParams,
}: PageProps<"/c/[...slug]">) {
  return (
    <Suspense
      fallback={
        <ProductGridSkeleton className="mx-auto max-w-page px-gutter py-section" />
      }
    >
      {params.then(({ slug }) => (
        <CategoryView path={slug.join("/")} searchParams={searchParams} />
      ))}
    </Suspense>
  );
}
