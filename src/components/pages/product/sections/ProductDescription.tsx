import { getDictionary } from "@/lib/i18n/get-dictionary";
import { fill } from "@/lib/text/fill";
import { formatNumber } from "@/lib/text/format-number";
import type { ProductSectionProps } from "@/types/components/pages/product";

export async function ProductDescription({
  product,
  locale,
}: ProductSectionProps) {
  const t = await getDictionary(locale, "product");
  const model = product.modelInfo;
  return (
    <section className="flex flex-col gap-2 text-sm">
      <h2 className="font-bold caps">{t.description}</h2>
      <p>{product.description}</p>
      {model ? (
        <p className="text-fg-muted">
          {fill(t.modelInfo, {
            height: formatNumber(model.heightCm, locale),
            size: model.sizeWorn,
          })}
        </p>
      ) : null}
    </section>
  );
}
