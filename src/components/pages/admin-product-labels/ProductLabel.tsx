import { Barcode } from "@/components/shared/admin/Barcode";
import { formatMoney } from "@/lib/money/format-money";
import type { ProductLabelProps } from "@/types/components/pages/admin-product-tools";

// One tag: shop, product, colour and size, price, barcode.
export function ProductLabel(props: ProductLabelProps) {
  const { product, options, code, store } = props;
  return (
    <article className="print-sheet product-label flex flex-col justify-between p-1 text-[0.5rem] leading-tight">
      <p className="flex justify-between gap-1">
        <span className="truncate">{store}</span>
        <strong className="text-xs">{formatMoney(product.price)}</strong>
      </p>
      <p className="truncate font-semibold">{product.name}</p>
      <p className="text-xs font-bold">{options}</p>
      <Barcode text={code} className="flex h-10 flex-col text-[0.4rem]" />
    </article>
  );
}
