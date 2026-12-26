import { ProductThumb } from "@/components/shared/admin/product/ProductThumb";
import { Icon } from "@/components/ui/icon";
import { IconButton } from "@/components/ui/icon-button";
import { QuantityStepper } from "@/components/ui/quantity-stepper";
import { ORDER_DESK_LIMITS } from "@/constants/admin/order-desk";
import { formatMoney } from "@/lib/money/format-money";
import { fill } from "@/lib/text/fill";
import type { OrderLineRowProps } from "@/types/components/pages/admin-order-desk";

// One item: photo, name, amount, price. It says so when the shop has too few.
export function OrderLineRow({
  line,
  priced,
  onQty,
  onRemove,
  t,
}: OrderLineRowProps) {
  const { skuId, name, options, qty, image } = line;
  const title = `${name}, ${options}`;
  const short = priced !== undefined && priced.available < qty;
  return (
    <li className="flex flex-wrap items-center gap-x-4 gap-y-3 py-3 text-sm">
      <ProductThumb
        row={{ image: image ? { src: image } : null, eager: true }}
      />
      <div className="min-w-40 flex-1">
        <p className="font-medium break-words">{name}</p>
        <p className="text-fg-muted">
          {options}
          {priced
            ? ` · ${fill(t.each, { price: formatMoney(priced.unitPrice.amount) })}`
            : null}
        </p>
        {short ? (
          <p className="text-danger">
            {priced.available
              ? fill(t.left, { count: priced.available })
              : t.gone}
          </p>
        ) : null}
      </div>
      <QuantityStepper
        value={qty}
        max={ORDER_DESK_LIMITS.perLine}
        onChange={(next) => onQty(skuId, next)}
        variant="compact"
        labels={{
          quantity: `${t.qty}: ${title}`,
          decrease: fill(t.less, { name: title }),
          increase: fill(t.more, { name: title }),
        }}
      />
      <span className="w-20 text-end font-medium tabular-nums">
        {priced ? formatMoney(priced.lineTotal.amount) : "…"}
      </span>
      <IconButton
        label={fill(t.remove, { name: title })}
        icon={<Icon name="close" size={16} />}
        size="sm"
        onClick={() => onRemove(skuId)}
      />
    </li>
  );
}
