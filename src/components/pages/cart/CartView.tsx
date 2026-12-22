import { BagContent } from "./sections/BagContent";
import { SimplePage } from "@/components/shared/simple-page";
import { getDictionary } from "@/lib/i18n/get-dictionary";

// /cart (L6): a static frame with the h1; the bag itself loads in the browser (noindex, §3.7).
export async function CartView() {
  const labels = await getDictionary("cart");
  return (
    <SimplePage title={labels.yourBag}>
      <BagContent labels={labels} />
    </SimplePage>
  );
}
