import { ReportsData } from "./ReportsData";
import { ModulePage } from "@/components/shared/admin";
import { getDictionary } from "@/lib/i18n/get-dictionary";
import type { ReportsViewProps } from "@/types/components/pages/admin-reports";

// /admin/reports?kind&from&to
export async function ReportsView({ searchParams }: ReportsViewProps) {
  const t = await getDictionary("adminReports");
  return (
    <ModulePage title={t.heading} description={t.subtitle}>
      <ReportsData searchParams={searchParams} />
    </ModulePage>
  );
}
