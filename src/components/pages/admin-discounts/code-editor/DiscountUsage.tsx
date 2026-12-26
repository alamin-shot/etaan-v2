import { DeleteDiscount } from "./DeleteDiscount";
import { Facts, Panel } from "@/components/shared/admin";
import { usedText } from "@/lib/admin/discounts/used-text";
import { formatMoney } from "@/lib/money/format-money";
import type { DiscountUsageProps } from "@/types/components/pages/admin-discount";

// How often the code was used and what it cost. A used code can't be deleted.
export function DiscountUsage({ saved, canDelete, t, ui }: DiscountUsageProps) {
  const u = t.usage;
  return (
    <Panel id="discount-usage" title={u.heading}>
      <div className="flex flex-col items-start gap-4 p-5">
        <Facts
          className="w-full"
          items={[
            { label: u.used, value: usedText(saved, t) },
            { label: u.given, value: formatMoney(saved.givenAway.amount) },
          ]}
        />
        {canDelete && saved.used === 0 ? (
          <DeleteDiscount id={saved.id} code={saved.code} t={t} ui={ui} />
        ) : null}
      </div>
    </Panel>
  );
}
