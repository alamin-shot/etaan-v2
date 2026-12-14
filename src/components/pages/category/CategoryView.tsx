import { notFound } from "next/navigation";

import { CategoryPageView } from "./CategoryPageView";
import { LandingView } from "./LandingView";
import { getCategoryCached } from "@/services/catalog/get-category-cached";
import type { CategoryViewProps } from "@/types/components/pages/category";

// /c/<path>: unknown → our 404; audience → landing (D-135); anything else → listing. Other
// failures go to the route's error boundary (friendly message + retry).
export async function CategoryView({
  path,
  locale,
  searchParams,
}: CategoryViewProps) {
  const result = await getCategoryCached(path, locale);
  if (!result.ok) {
    if (result.error.status === 404) notFound();
    throw new Error(`Category ${result.error.code}`);
  }
  if (result.data.category.kind === "audience") {
    return <LandingView category={result.data} locale={locale} />;
  }
  return (
    <CategoryPageView
      category={result.data}
      locale={locale}
      searchParams={searchParams}
    />
  );
}
