import { CartLayer } from "./CartLayer";
import { QuickAddLayer } from "./QuickAddLayer";
import { getDictionary } from "@/lib/i18n/get-dictionary";

// Server part of the bag drawer and the quick-add sheet: only the text. Nothing renders until
// one of them opens.
export async function CartArea() {
  const [labels, product] = await Promise.all([
    getDictionary("cart"),
    getDictionary("product"),
  ]);
  return (
    <>
      <CartLayer labels={labels} soldOutLabel={product.soldOut} />
      <QuickAddLayer labels={labels} soldOutLabel={product.soldOut} />
    </>
  );
}
