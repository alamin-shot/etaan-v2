import { HomeEditorData } from "./HomeEditorData";
import { ContentFrame } from "@/components/pages/admin-content/ContentFrame";
import { getDictionary } from "@/lib/i18n/get-dictionary";

// /admin/content/home
export async function HomeEditorView() {
  const { home: t } = await getDictionary("adminContent");
  return (
    <ContentFrame title={t.heading} description={t.subtitle} shopHref="/">
      <HomeEditorData />
    </ContentFrame>
  );
}
