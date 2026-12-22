import { CategoryPageView } from "./CategoryPageView";
import { LandingView } from "./LandingView";
import { leaveMissingItem } from "@/lib/catalog/leave-missing-item";
import { getCategoryCached } from "@/services/catalog/get-category-cached";
import type { CategoryViewProps } from "@/types/components/pages/category";

// /c/<path>: unknown → our 404; audience → landing (D-135); anything else → listing. Other
// failures go to the route's error boundary (friendly message + retry).
export async function CategoryView({ path, searchParams }: CategoryViewProps) {
  const result = await getCategoryCached(path);
  if (!result.ok) {
    if (result.error.status === 404) await leaveMissingItem("c", path);
    throw new Error(`Category ${result.error.code}`);
  }
  if (result.data.category.kind === "audience") {
    return <LandingView category={result.data} />;
  }
  return (
    <CategoryPageView category={result.data} searchParams={searchParams} />
  );
}
