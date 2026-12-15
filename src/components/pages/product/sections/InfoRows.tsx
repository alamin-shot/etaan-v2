import { InfoRow } from "@/components/pages/product/drawers";
import { DeliveryInfo, InfoList } from "@/components/pages/product/info";
import { SizeGuidePanel } from "@/components/shared/size-guide";
import { getDictionary } from "@/lib/i18n/get-dictionary";
import { getSizeGuideCached } from "@/services/catalog/get-size-guide-cached";
import type { ProductSectionProps } from "@/types/components/pages/product";

// The three "+" rows of the reference: size guide, details and care, delivery and returns.
export async function InfoRows({ product }: ProductSectionProps) {
  const [t, { close }, errors, guide] = await Promise.all([
    getDictionary("product"),
    getDictionary("common"),
    getDictionary("errors"),
    getSizeGuideCached(product.sizeGuideId),
  ]);
  return (
    <ul className="border-t border-border">
      <InfoRow drawer="size-guide" title={t.sizeGuide} closeLabel={close} wide>
        {guide.ok ? (
          <SizeGuidePanel guide={guide.data} />
        ) : (
          <p>{errors.errorText}</p>
        )}
      </InfoRow>
      <InfoRow drawer="details" title={t.detailsTitle} closeLabel={close}>
        <div className="flex flex-col gap-6">
          <InfoList title={t.details} items={product.details} />
          <InfoList title={t.care} items={product.care} />
        </div>
      </InfoRow>
      <InfoRow drawer="delivery" title={t.deliveryTitle} closeLabel={close}>
        <DeliveryInfo />
      </InfoRow>
    </ul>
  );
}
