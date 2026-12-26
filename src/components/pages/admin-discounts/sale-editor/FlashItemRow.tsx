import { MoneyField } from "@/components/shared/form";
import { Icon } from "@/components/ui/icon";
import { IconButton } from "@/components/ui/icon-button";
import { formatMoney } from "@/lib/money/format-money";
import { fill } from "@/lib/text/fill";
import type { FlashItemRowProps } from "@/types/components/pages/admin-flash-sale";

// One product: its normal price, the sale price, and remove.
export function FlashItemRow({
  item,
  index,
  taken,
  onRemove,
  t,
}: FlashItemRowProps) {
  const { items: i, fields: f } = t.sales;
  return (
    <li className="grid grid-cols-[1fr_auto] items-start gap-x-3 gap-y-3 py-4 sm:grid-cols-[1fr_12rem_auto]">
      <div className="min-w-0 text-sm">
        <p className="font-semibold break-words">{item.name}</p>
        <p className="text-fg-muted">
          {fill(i.normal, { price: formatMoney(item.price) })}
        </p>
        {taken ? (
          <p role="alert" className="text-danger">
            {i.taken}
          </p>
        ) : null}
      </div>
      <div className="col-start-1 row-start-2 sm:col-start-2 sm:row-start-1">
        <MoneyField name={`items.${index}.salePrice`} label={f.salePrice} />
      </div>
      <IconButton
        label={fill(i.remove, { name: item.name })}
        icon={<Icon name="close" size={20} />}
        onClick={onRemove}
      />
    </li>
  );
}
