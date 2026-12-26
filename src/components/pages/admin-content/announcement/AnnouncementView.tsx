import { AnnouncementData } from "./AnnouncementData";
import { ContentFrame } from "@/components/pages/admin-content/ContentFrame";
import { getDictionary } from "@/lib/i18n/get-dictionary";

// /admin/content/announcement
export async function AnnouncementView() {
  const { announcement: t } = await getDictionary("adminContent");
  return (
    <ContentFrame title={t.heading} description={t.subtitle} shopHref="/">
      <AnnouncementData />
    </ContentFrame>
  );
}
