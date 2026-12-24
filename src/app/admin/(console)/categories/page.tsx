import { CategoriesView } from "@/components/pages/admin-categories";
import { adminPageTitle } from "@/lib/admin/admin-page-title";

export const generateMetadata = () => adminPageTitle("categoriesTitle");

// Categories (L3): the tree streams in; the heading is ready with the shell.
export default function AdminCategoriesPage({
  searchParams,
}: PageProps<"/admin/categories">) {
  return <CategoriesView searchParams={searchParams} />;
}
