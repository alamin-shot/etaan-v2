import { FlashSalesData } from "./FlashSalesData";
import { DiscountsFrame } from "@/components/pages/admin-discounts/DiscountsFrame";
import { NewButton } from "@/components/shared/admin/NewButton";
import { getDictionary } from "@/lib/i18n/get-dictionary";
import type { DiscountsViewProps } from "@/types/components/pages/admin-discount";

// /admin/discounts/flash-sales: planned, running and ended sales.
export async function FlashSalesView({ searchParams }: DiscountsViewProps) {
  const { sales: t } = await getDictionary("adminDiscounts");
  return (
    <DiscountsFrame
      value="sales"
      actions={
        <NewButton
          href="/admin/discounts/flash-sales/new"
          label={t.new}
          permission="promotions.create"
        />
      }
    >
      <FlashSalesData searchParams={searchParams} />
    </DiscountsFrame>
  );
}
