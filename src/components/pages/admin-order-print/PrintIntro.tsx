import { PrintBar } from "@/components/shared/admin/print";
import { ordersHref } from "@/lib/admin/orders/orders-href";
import { fill } from "@/lib/text/fill";
import type { PrintIntroProps } from "@/types/components/pages/admin-order-print";

// Above several sheets, never on paper: the way back, how many there are, and any that are missing.
export function PrintIntro({ title, asked, found, t }: PrintIntroProps) {
  return (
    <>
      <PrintBar
        backHref={ordersHref({})}
        backLabel={t.backToList}
        print={found ? t.print : undefined}
      />
      <h1 className="text-lg font-bold print:hidden">
        {fill(title, { count: found })}
      </h1>
      {asked > found ? (
        <p role="alert" className="text-sm text-danger print:hidden">
          {fill(t.missing, { count: asked - found })}
        </p>
      ) : null}
      {found ? null : <p>{t.none}</p>}
    </>
  );
}
