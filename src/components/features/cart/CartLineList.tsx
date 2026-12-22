import { CartLine } from "./CartLine";
import type { CartLineListProps } from "@/types/components/features/cart";

// The bag's lines, the same in the drawer and on /cart.
export function CartLineList({ cart, labels, onNavigate }: CartLineListProps) {
  return (
    <ul className="flex flex-col divide-y divide-border">
      {cart.lines.map((line) => (
        <CartLine
          key={line.lineId}
          line={line}
          labels={labels}
          reduced={cart.warnings.find((w) => w.lineId === line.lineId)}
          onNavigate={onNavigate}
        />
      ))}
    </ul>
  );
}
