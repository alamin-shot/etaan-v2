"use client";

import Image from "next/image";

import { ProductPicker } from "./ProductPicker";
import { FieldCard } from "@/components/shared/admin/editor/FieldCard";
import { ListItemCard } from "@/components/shared/admin/editor/ListItemCard";
import { FormAlert } from "@/components/shared/form";
import { usePickedProducts } from "@/hooks/admin/products/use-picked-products";
import { formatMoney } from "@/lib/money/format-money";
import type { PickedProductsProps } from "@/types/components/shared/admin-product";

// Search on top, the chosen products below in the shop's order.
export function PickedProducts({
  title,
  hint,
  none,
  list: texts,
  picker,
}: PickedProductsProps) {
  const { list, products, chosen, add } = usePickedProducts();
  return (
    <FieldCard title={title} description={hint}>
      <ProductPicker chosen={chosen} onPick={add} t={picker} />
      {list.error ? <FormAlert tone="error">{list.error}</FormAlert> : null}
      {products.length ? (
        <ol className="flex flex-col gap-3">
          {list.items.map(({ id }, index) => {
            const product = products[index];
            return product ? (
              <ListItemCard
                key={id}
                name={product.name}
                index={index}
                list={list}
                t={texts}
              >
                <p className="flex items-center gap-3 text-sm text-fg-muted">
                  {product.image ? (
                    <Image
                      src={product.image}
                      alt=""
                      width={36}
                      height={48}
                      sizes="36px"
                      className="h-12 w-9 rounded-control object-cover"
                    />
                  ) : null}
                  {formatMoney(product.price)}
                </p>
              </ListItemCard>
            ) : null;
          })}
        </ol>
      ) : (
        <p className="text-sm text-fg-muted">{none}</p>
      )}
    </FieldCard>
  );
}
