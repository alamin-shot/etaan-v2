import { Amount, Panel, ShortTime } from "@/components/shared/admin";
import { Button } from "@/components/ui/button";
import { payoutNewHref } from "@/lib/admin/billing/billing-href";
import { staffTime } from "@/lib/date/staff-time";
import { fill } from "@/lib/text/fill";
import type { CourierDebtsProps } from "@/types/components/pages/admin-billing";

// Which courier owes how much, and since when.
export function CourierDebts({
  couriers,
  canBook,
  admin,
  t,
}: CourierDebtsProps) {
  const c = t.couriers;
  return (
    <Panel id="courier-debts" title={c.heading} description={c.description}>
      {couriers.length ? (
        <ul className="divide-y divide-border">
          {couriers.map(({ courier, name, parcels, amount, oldestAt }) => (
            <li
              key={courier}
              className="flex flex-wrap items-center justify-between gap-x-6 gap-y-2 px-5 py-4 text-sm"
            >
              <div className="min-w-40">
                <p className="font-semibold">{name}</p>
                <p className="text-fg-muted">
                  {c.parcels}: {parcels} · {c.oldest}{" "}
                  <ShortTime time={staffTime(oldestAt, admin.today)} />
                </p>
              </div>
              <div className="flex items-center gap-4">
                <Amount money={amount} />
                {canBook ? (
                  <Button
                    href={payoutNewHref(courier)}
                    prefetch={false}
                    variant="outline"
                    size="sm"
                    aria-label={fill(c.bookNamed, { name })}
                  >
                    {c.book}
                  </Button>
                ) : null}
              </div>
            </li>
          ))}
        </ul>
      ) : (
        <p className="p-5 text-sm text-fg-muted">{c.none}</p>
      )}
    </Panel>
  );
}
