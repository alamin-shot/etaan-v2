import { SupplierStatus } from "@/components/pages/admin-suppliers/list/SupplierStatus";
import { Facts, Panel, ShortTime } from "@/components/shared/admin";
import { staffTime } from "@/lib/date/staff-time";
import { formatMoney } from "@/lib/money/format-money";
import type { SupplierFactsProps } from "@/types/components/pages/admin-suppliers";

// How much was bought here, and when last.
export function SupplierFacts({ supplier, admin, t }: SupplierFactsProps) {
  const s = t.suppliers;
  const { active, purchases, spent, lastPurchaseAt } = supplier;
  return (
    <Panel id="supplier-facts" title={s.purchases}>
      <Facts
        className="p-5"
        items={[
          { label: s.status, value: <SupplierStatus active={active} t={t} /> },
          { label: s.purchases, value: purchases },
          { label: s.spent, value: formatMoney(spent.amount) },
          {
            label: s.last,
            value: lastPurchaseAt ? (
              <ShortTime time={staffTime(lastPurchaseAt, admin.today)} />
            ) : (
              s.never
            ),
          },
        ]}
      />
    </Panel>
  );
}
