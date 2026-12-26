"use client";

import { ProductThumb } from "./ProductThumb";
import { Icon } from "@/components/ui/icon";
import { Input } from "@/components/ui/input";
import { useProductPicker } from "@/hooks/admin/products/use-product-picker";
import { formatMoney } from "@/lib/money/format-money";
import { fill } from "@/lib/text/fill";
import type { ProductPickerProps } from "@/types/components/shared/admin-product";

// Search box with the found products below; a click adds one.
export function ProductPicker(props: ProductPickerProps) {
  const { t } = props;
  const { text, status, search, results, pick } = useProductPicker(props);
  const line = {
    idle: "",
    busy: t.searching,
    failed: t.failed,
    done: results.length ? "" : t.none,
  }[status];
  return (
    <div className="flex flex-col gap-2">
      <Input
        type="search"
        label={t.label}
        hint={t.hint}
        value={text}
        onChange={(event) => search(event.target.value)}
        onKeyDown={(event) => {
          if (event.key === "Enter") event.preventDefault();
        }}
        prefix={<Icon name="search" size={20} />}
        autoComplete="off"
      />
      <p role="status" className="text-sm text-fg-muted">
        {line}
      </p>
      {results.length ? (
        <ul className="max-h-80 divide-y divide-border overflow-y-auto rounded-control border border-border">
          {results.map((row) => (
            <li key={row.id}>
              <button
                type="button"
                aria-label={fill(t.add, { name: row.name })}
                onClick={() => pick(row)}
                className="flex w-full items-center gap-3 px-3 py-2 text-start text-sm outline-offset-[-2px] outline-focus hover:bg-bg-subtle focus-visible:outline-2"
              >
                <ProductThumb row={{ image: row.image, eager: true }} />
                <span className="min-w-0 flex-1 break-words">{row.name}</span>
                <span className="tabular-nums">
                  {formatMoney(row.price.amount)}
                </span>
              </button>
            </li>
          ))}
        </ul>
      ) : null}
    </div>
  );
}
