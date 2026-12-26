"use client";

import { FormAlert } from "@/components/shared/form";
import { Button } from "@/components/ui/button";
import { REFUSED_WARNING } from "@/constants/admin/customers";
import { useCustomerLookup } from "@/hooks/admin/order-desk/use-customer-lookup";
import { fill } from "@/lib/text/fill";
import type { CustomerFoundProps } from "@/types/components/pages/admin-order-desk";

// Who the typed number belongs to: earlier orders, refused parcels, a block, the last address.
export function CustomerFound({ t }: CustomerFoundProps) {
  const { customer, useAddress } = useCustomerLookup();
  return (
    <div role="status" className="flex flex-col items-start gap-3 empty:hidden">
      {customer ? (
        <>
          <p className="text-sm">
            {fill(t.known, { name: customer.name, count: customer.orders })}
          </p>
          {customer.blocked ? (
            <FormAlert tone="error">{t.blocked}</FormAlert>
          ) : null}
          {customer.refused >= REFUSED_WARNING ? (
            <FormAlert tone="error">
              {fill(t.refused, { count: customer.refused })}
            </FormAlert>
          ) : null}
          {useAddress ? (
            <Button
              type="button"
              size="sm"
              variant="outline"
              onClick={useAddress}
            >
              {t.useAddress}
            </Button>
          ) : null}
        </>
      ) : null}
    </div>
  );
}
