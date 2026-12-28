"use client";

import { AddCategory } from "./AddCategory";
import { FlashItemRow } from "./FlashItemRow";
import { PercentForAll } from "./PercentForAll";
import { FieldCard } from "@/components/shared/admin/editor";
import { ProductPicker } from "@/components/shared/admin/product/ProductPicker";
import { FormAlert } from "@/components/shared/form";
import { useFlashItems } from "@/hooks/admin/discounts/use-flash-items";
import type { FlashItemsProps } from "@/types/components/pages/admin-flash-sale";

// The products of the sale with their prices.
export function FlashItems({ taken, categories, picker, t }: FlashItemsProps) {
  const list = useFlashItems();
  const { sections, items: i } = t.sales;
  return (
    <FieldCard title={sections.items} description={i.hint}>
      <ProductPicker chosen={list.chosen} onPick={list.add} t={picker} />
      {categories.length ? <AddCategory categories={categories} t={i} /> : null}
      {list.error ? <FormAlert tone="error">{list.error}</FormAlert> : null}
      {list.items.length ? (
        <>
          <PercentForAll list={list} t={t} />
          <ul className="divide-y divide-border">
            {list.items.map((item, index) => (
              <FlashItemRow
                key={item.id}
                item={item}
                index={index}
                taken={taken.includes(item.productId)}
                onRemove={() => list.remove(index)}
                t={t}
              />
            ))}
          </ul>
        </>
      ) : (
        <p className="text-sm text-fg-muted">{i.none}</p>
      )}
    </FieldCard>
  );
}
