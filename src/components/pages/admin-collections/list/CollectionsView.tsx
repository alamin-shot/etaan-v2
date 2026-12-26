import { CollectionsData } from "./CollectionsData";
import { ModulePage } from "@/components/shared/admin";
import { NewButton } from "@/components/shared/admin/NewButton";
import { getDictionary } from "@/lib/i18n/get-dictionary";
import type { SearchViewProps } from "@/types/components/shared/admin-page";

// /admin/collections: products chosen by hand.
export async function CollectionsView({ searchParams }: SearchViewProps) {
  const { collections: t } = await getDictionary("adminProductTools");
  return (
    <ModulePage
      title={t.heading}
      description={t.subtitle}
      actions={
        <NewButton
          href="/admin/collections/new"
          label={t.new}
          permission="categories.create"
        />
      }
    >
      <CollectionsData searchParams={searchParams} />
    </ModulePage>
  );
}
