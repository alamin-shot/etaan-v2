import { AdminIcon } from "@/components/shared/admin/AdminIcon";
import { Button } from "@/components/ui/button";
import { REFUSED_WARNING } from "@/constants/admin/customers";
import { customerHref } from "@/lib/admin/customers/customers-href";
import { getDictionary } from "@/lib/i18n/get-dictionary";
import { fill } from "@/lib/text/fill";
import type { CustomerWarningProps } from "@/types/components/pages/admin-customer";

// Before anyone ships: this number refused parcels, or is blocked (D-310 Q8).
export async function CustomerWarning({
  customer,
  canOpen,
}: CustomerWarningProps) {
  const { id, refused, blocked } = customer;
  if (!blocked && refused < REFUSED_WARNING) return null;
  const { warning: t } = await getDictionary("adminCustomers");
  return (
    <div
      role="note"
      className="flex flex-wrap items-center gap-x-4 gap-y-2 rounded-card border border-warning bg-bg px-5 py-4 text-sm"
    >
      <AdminIcon name="warning" className="text-warning" />
      <div className="min-w-0 flex-1">
        {blocked ? <p>{t.blocked}</p> : null}
        {refused >= REFUSED_WARNING ? (
          <p>{fill(t.refused, { count: refused })}</p>
        ) : null}
      </div>
      {canOpen ? (
        <Button
          href={customerHref(id)}
          prefetch={false}
          variant="outline"
          size="sm"
        >
          {t.open}
        </Button>
      ) : null}
    </div>
  );
}
