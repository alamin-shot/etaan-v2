import { ReturnsData } from "./ReturnsData";
import { ModulePage } from "@/components/shared/admin";
import { getDictionary } from "@/lib/i18n/get-dictionary";
import type { ReturnsViewProps } from "@/types/components/pages/admin-return";

// /admin/returns: every case, newest first.
export async function ReturnsView({ searchParams }: ReturnsViewProps) {
  const t = await getDictionary("adminReturns");
  return (
    <ModulePage title={t.heading} description={t.subtitle}>
      <ReturnsData searchParams={searchParams} />
    </ModulePage>
  );
}
