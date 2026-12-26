import { ActivityData } from "./ActivityData";
import { ModulePage } from "@/components/shared/admin";
import { getDictionary } from "@/lib/i18n/get-dictionary";
import type { ActivityViewProps } from "@/types/components/pages/admin-activity";

// /admin/activity: the change history of the whole admin.
export async function ActivityView({ searchParams }: ActivityViewProps) {
  const t = await getDictionary("adminActivity");
  return (
    <ModulePage title={t.heading} description={t.subtitle}>
      <ActivityData searchParams={searchParams} />
    </ModulePage>
  );
}
