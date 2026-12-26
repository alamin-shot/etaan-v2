import { ArrangeData } from "./ArrangeData";
import { EditorSkeleton, ModulePage } from "@/components/shared/admin";
import { getDictionary } from "@/lib/i18n/get-dictionary";
import type { SearchViewProps } from "@/types/components/shared/admin-page";

// /admin/products/arrange?category=men/shirts
export async function ArrangeView({ searchParams }: SearchViewProps) {
  const { arrange: t } = await getDictionary("adminProductTools");
  return (
    <ModulePage
      title={t.heading}
      description={t.subtitle}
      back={{ href: "/admin/categories", label: t.back }}
      skeleton={<EditorSkeleton />}
      narrow
    >
      <ArrangeData searchParams={searchParams} />
    </ModulePage>
  );
}
