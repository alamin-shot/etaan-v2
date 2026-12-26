import { StockHistoryData } from "./StockHistoryData";
import { ModulePage } from "@/components/shared/admin";
import { getDictionary } from "@/lib/i18n/get-dictionary";
import type { SearchViewProps } from "@/types/components/shared/admin-page";

// /admin/stock/history: why the numbers are what they are.
export async function StockHistoryView({ searchParams }: SearchViewProps) {
  const { history: t } = await getDictionary("adminPurchasing");
  return (
    <ModulePage
      title={t.heading}
      description={t.subtitle}
      back={{ href: "/admin/stock", label: t.back }}
    >
      <StockHistoryData searchParams={searchParams} />
    </ModulePage>
  );
}
