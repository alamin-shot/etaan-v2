import { ContentHub } from "./ContentHub";
import { ModulePage } from "@/components/shared/admin";
import { getDictionary } from "@/lib/i18n/get-dictionary";

// /admin/content: everything staff can write, in three groups.
export async function ContentHubView() {
  const t = await getDictionary("adminContent");
  return (
    <ModulePage title={t.heading} description={t.subtitle}>
      <ContentHub />
    </ModulePage>
  );
}
