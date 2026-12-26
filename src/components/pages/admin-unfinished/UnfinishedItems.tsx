import type { UnfinishedItemsProps } from "@/types/components/pages/admin-delivery";

// "2 × Linen shirt, White · M", one line each.
export function UnfinishedItems({ lines }: UnfinishedItemsProps) {
  return (
    <ul className="text-sm">
      {lines.map(({ skuId, qty, product, colour, size }) => (
        <li key={skuId}>
          {qty} × {product.name}, {colour.name} · {size.label}
        </li>
      ))}
    </ul>
  );
}
