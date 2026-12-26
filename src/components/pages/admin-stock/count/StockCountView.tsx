import { StockCountData } from "./StockCountData";
import { EditorSkeleton, ModulePage } from "@/components/shared/admin";
import { getDictionary } from "@/lib/i18n/get-dictionary";

// /admin/stock/count: what is really on the shelf.
export async function StockCountView() {
  const { count: t, history } = await getDictionary("adminPurchasing");
  return (
    <ModulePage
      title={t.heading}
      description={t.subtitle}
      back={{ href: "/admin/stock", label: history.back }}
      skeleton={<EditorSkeleton />}
      narrow
    >
      <StockCountData />
    </ModulePage>
  );
}
