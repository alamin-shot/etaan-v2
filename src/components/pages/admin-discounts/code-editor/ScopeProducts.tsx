"use client";

import { ProductPicker } from "@/components/shared/admin/product/ProductPicker";
import { FormAlert } from "@/components/shared/form";
import { Icon } from "@/components/ui/icon";
import { IconButton } from "@/components/ui/icon-button";
import { useScopeProducts } from "@/hooks/admin/discounts/use-scope-products";
import { fill } from "@/lib/text/fill";
import type { ScopeProductsProps } from "@/types/components/pages/admin-discount";

// Search on top, the chosen products below.
export function ScopeProducts({ picker, t }: ScopeProductsProps) {
  const list = useScopeProducts();
  return (
    <>
      <ProductPicker chosen={list.chosen} onPick={list.add} t={picker} />
      {list.error ? <FormAlert tone="error">{list.error}</FormAlert> : null}
      {list.items.length ? (
        <ul className="divide-y divide-border">
          {list.items.map(({ id, name }, index) => (
            <li key={id} className="flex items-center gap-3 py-2 text-sm">
              <span className="min-w-0 flex-1 break-words">{name}</span>
              <IconButton
                label={fill(t.remove, { name })}
                icon={<Icon name="close" size={20} />}
                onClick={() => list.remove(index)}
              />
            </li>
          ))}
        </ul>
      ) : (
        <p className="text-sm text-fg-muted">{t.none}</p>
      )}
    </>
  );
}
