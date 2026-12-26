import { Panel } from "@/components/shared/admin";
import { ProductThumb } from "@/components/shared/admin/product/ProductThumb";
import { choiceName } from "@/lib/admin/lists/choice-name";
import { returnReasons } from "@/lib/admin/lists/fixed-choices";
import { formatMoney } from "@/lib/money/format-money";
import type { ReturnSectionProps } from "@/types/components/pages/admin-return";

// What comes back and why; after the parcel arrived also what went into stock.
export async function ReturnItems({ item, t }: ReturnSectionProps) {
  const d = t.detail;
  const reasons = await returnReasons(t);
  return (
    <Panel id="return-items" title={d.items}>
      <ul className="divide-y divide-border px-5">
        {item.lines.map((line) => (
          <li key={line.lineId} className="flex gap-4 py-4 text-sm">
            <ProductThumb row={{ image: line.product.image, eager: false }} />
            <div className="min-w-0 flex-1">
              <p className="font-semibold break-words">{line.product.name}</p>
              <p className="text-fg-muted">
                {line.colour.name}, {line.size.label} × {line.qty}
              </p>
              <p>{choiceName(reasons, line.reason)}</p>
              {line.restocked === null ? null : (
                <p className="text-fg-muted">
                  {line.restocked ? d.restocked : d.notRestocked}
                </p>
              )}
            </div>
            <span className="tabular-nums">
              {formatMoney(line.unitPrice.amount * line.qty)}
            </span>
          </li>
        ))}
      </ul>
    </Panel>
  );
}
