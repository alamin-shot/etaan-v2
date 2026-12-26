import { DiscountsData } from "./DiscountsData";
import { DiscountsFrame } from "@/components/pages/admin-discounts/DiscountsFrame";
import { NewButton } from "@/components/shared/admin/NewButton";
import { getDictionary } from "@/lib/i18n/get-dictionary";
import type { DiscountsViewProps } from "@/types/components/pages/admin-discount";

// /admin/discounts: the codes, newest first.
export async function DiscountsView({ searchParams }: DiscountsViewProps) {
  const t = await getDictionary("adminDiscounts");
  return (
    <DiscountsFrame
      value="codes"
      actions={
        <NewButton
          href="/admin/discounts/new"
          label={t.new}
          permission="promotions.create"
        />
      }
    >
      <DiscountsData searchParams={searchParams} />
    </DiscountsFrame>
  );
}
