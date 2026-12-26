"use client";

import { ProductThumb } from "./ProductThumb";
import { SkuPicker } from "./SkuPicker";
import { FormAlert } from "@/components/shared/form";
import { Icon } from "@/components/ui/icon";
import { IconButton } from "@/components/ui/icon-button";
import { useSkuLines } from "@/hooks/admin/products/use-sku-lines";
import { fill } from "@/lib/text/fill";
import type { SkuLinesProps } from "@/types/components/shared/admin-product";

// The "lines" of the surrounding form: colours and sizes from the search, each with its own fields.
export function SkuLines({ colours, picker, t, children }: SkuLinesProps) {
  const { lines, chosen, error, add, remove } = useSkuLines();
  return (
    <div className="flex flex-col gap-4">
      <SkuPicker
        chosen={chosen}
        colours={colours}
        allowEmpty
        onPick={(choice) => add([choice])}
        onPickAll={add}
        t={picker}
      />
      {error ? <FormAlert tone="error">{error}</FormAlert> : null}
      {lines.length ? (
        <ul className="divide-y divide-border border-t border-border">
          {lines.map((line, index) => {
            const name = `${line.name}, ${line.options}`;
            return (
              <li
                key={line.skuId}
                className="flex flex-wrap items-start gap-x-4 gap-y-3 py-4 text-sm"
              >
                <ProductThumb
                  row={{
                    image: line.image ? { src: line.image } : null,
                    eager: true,
                  }}
                />
                <div className="min-w-36 flex-1">
                  <p className="font-medium break-words">{line.name}</p>
                  <p className="text-fg-muted">{line.options}</p>
                </div>
                {children(line, index, name)}
                <IconButton
                  label={fill(t.remove, { name })}
                  icon={<Icon name="close" size={16} />}
                  size="sm"
                  onClick={() => remove(index)}
                />
              </li>
            );
          })}
        </ul>
      ) : (
        <p className="text-sm text-fg-muted">{t.none}</p>
      )}
    </div>
  );
}
