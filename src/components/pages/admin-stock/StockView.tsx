import { StockData } from "./StockData";
import { StockLinks } from "./StockLinks";
import { ModulePage } from "@/components/shared/admin";
import { isModuleOn } from "@/lib/admin/modules/is-module-on";
import { getDictionary } from "@/lib/i18n/get-dictionary";
import type { StockViewProps } from "@/types/components/pages/admin-stock";

// /admin/stock: which products need new stock, and a quick editor per colour and size.
export async function StockView({ searchParams }: StockViewProps) {
  const t = await getDictionary("adminStock");
  return (
    <ModulePage
      title={t.heading}
      description={t.subtitle}
      actions={isModuleOn("purchasing") ? <StockLinks /> : null}
    >
      <StockData searchParams={searchParams} />
    </ModulePage>
  );
}
