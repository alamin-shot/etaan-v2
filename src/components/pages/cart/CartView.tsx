import { BagContent } from "./sections/BagContent";
import { SimplePage } from "@/components/shared/simple-page";
import { isModuleOn } from "@/lib/admin/modules/is-module-on";
import { getDictionary } from "@/lib/i18n/get-dictionary";

// /cart (L6): a static frame with the h1; the bag itself loads in the browser (noindex, §3.7).
// A screen of space is kept for it, so the footer never jumps when a short bag replaces the skeleton.
export async function CartView() {
  const labels = await getDictionary("cart");
  return (
    <SimplePage title={labels.yourBag}>
      <div className="min-h-svh">
        <BagContent labels={labels} codes={isModuleOn("discounts")} />
      </div>
    </SimplePage>
  );
}
