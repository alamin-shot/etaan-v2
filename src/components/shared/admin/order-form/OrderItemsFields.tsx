"use client";

import { DiscountFields } from "./DiscountFields";
import { OrderLineRow } from "./OrderLineRow";
import { QuoteSummary } from "./QuoteSummary";
import { SkuPicker } from "@/components/shared/admin/product/SkuPicker";
import { FormAlert } from "@/components/shared/form";
import { useOrderItems } from "@/hooks/admin/order-desk/use-order-items";
import type { OrderItemsFieldsProps } from "@/types/components/pages/admin-order-desk";

// What is bought, the discount and the total, inside a <Form>: a new order and "Change items".
export function OrderItemsFields({
  orderId,
  colours,
  picker,
  t,
  tOrders,
}: OrderItemsFieldsProps) {
  const items = useOrderItems(orderId);
  const priced = new Map(items.quote?.lines.map((line) => [line.skuId, line]));
  return (
    <div className="flex flex-col gap-5">
      <SkuPicker
        chosen={items.lines.map(({ skuId }) => skuId)}
        colours={colours}
        onPick={items.add}
        t={picker}
      />
      {items.lines.length ? (
        <ul className="divide-y divide-border border-y border-border">
          {items.lines.map((line) => (
            <OrderLineRow
              key={line.skuId}
              line={line}
              priced={priced.get(line.skuId)}
              onQty={items.setQty}
              onRemove={items.remove}
              t={t.items}
            />
          ))}
        </ul>
      ) : (
        <p className="text-sm text-fg-muted">{t.items.empty}</p>
      )}
      {items.error ? <FormAlert tone="error">{items.error}</FormAlert> : null}
      <DiscountFields kind={items.kind} t={t.discount} />
      <QuoteSummary
        quote={items.quote}
        status={items.status}
        retry={items.retry}
        t={t}
        tOrders={tOrders}
      />
    </div>
  );
}
