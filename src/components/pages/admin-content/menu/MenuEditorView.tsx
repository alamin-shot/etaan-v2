import { MenuEditorData } from "./MenuEditorData";
import { ContentFrame } from "@/components/pages/admin-content/ContentFrame";
import { getDictionary } from "@/lib/i18n/get-dictionary";
import type { SearchViewProps } from "@/types/components/shared/admin-page";

// /admin/content/menu: the shop's menu and footer links.
export async function MenuEditorView({ searchParams }: SearchViewProps) {
  const t = await getDictionary("adminShopMenu");
  return (
    <ContentFrame title={t.heading} description={t.subtitle} shopHref="/">
      <MenuEditorData searchParams={searchParams} />
    </ContentFrame>
  );
}
