import { formatMoney } from "@/lib/money/format-money";
import type { PrintSheetProps } from "@/types/components/pages/admin-order-print";

const CELL = "border-b border-border py-2 pe-4 align-top";

// The items; prices only on the invoice.
export function PrintLines({ order, kind, t }: PrintSheetProps) {
  const priced = kind === "invoice";
  return (
    <table className="w-full border-collapse text-start">
      <thead>
        <tr>
          <th className={`${CELL} text-start`}>{t.item}</th>
          <th className={`${CELL} text-start`}>{t.sku}</th>
          <th className={`${CELL} text-end`}>{t.qty}</th>
          {priced ? (
            <>
              <th className={`${CELL} text-end`}>{t.price}</th>
              <th className={`${CELL} pe-0 text-end`}>{t.lineTotal}</th>
            </>
          ) : null}
        </tr>
      </thead>
      <tbody>
        {order.lines.map((line) => (
          <tr key={line.skuId}>
            <td className={CELL}>{line.product.name}</td>
            <td className={CELL}>
              {line.colour.name} / {line.size.label}
            </td>
            <td className={`${CELL} text-end tabular-nums`}>{line.qty}</td>
            {priced ? (
              <>
                <td className={`${CELL} text-end tabular-nums`}>
                  {formatMoney(line.unitPrice.amount)}
                </td>
                <td className={`${CELL} pe-0 text-end tabular-nums`}>
                  {formatMoney(line.lineTotal.amount)}
                </td>
              </>
            ) : null}
          </tr>
        ))}
      </tbody>
    </table>
  );
}
