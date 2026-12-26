"use client";

import { SelectField } from "@/components/shared/form";
import { useExchangeOptions } from "@/hooks/admin/returns/use-exchange-options";
import type { ExchangeFieldProps } from "@/types/components/pages/admin-order-returns";

// The colour and size that go out instead, from what is in stock now.
export function ExchangeField({
  line,
  index,
  colours,
  t: { create: t },
}: ExchangeFieldProps) {
  const options = useExchangeOptions({ line, colours });
  if (!options?.length) {
    return (
      <p role="status" className="text-sm text-fg-muted sm:col-span-2">
        {options ? t.noItems : t.loadingItems}
      </p>
    );
  }
  return (
    <SelectField
      name={`lines.${index}.newSkuId`}
      label={t.newItem}
      placeholder={t.newItemPlaceholder}
      options={options}
      className="sm:col-span-2"
    />
  );
}
