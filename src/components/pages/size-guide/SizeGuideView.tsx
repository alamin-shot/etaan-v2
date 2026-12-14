import { JumpLinks, SimplePage } from "@/components/shared/simple-page";
import { SizeGuidePanel } from "@/components/shared/size-guide";
import { getDictionary } from "@/lib/i18n/get-dictionary";
import { getAllSizeGuides } from "@/services/catalog/get-all-size-guides";
import type { SizeGuideViewProps } from "@/types/components/pages/content";

// /size-guide (D-140, D-221): every guide on one page, the same panel as the product drawer.
export async function SizeGuideView({ locale }: SizeGuideViewProps) {
  const [guides, product, t] = await Promise.all([
    getAllSizeGuides(locale),
    getDictionary(locale, "product"),
    getDictionary(locale, "content"),
  ]);
  return (
    <SimplePage title={product.sizeGuide} locale={locale}>
      <p className="max-w-3xl">{t.sizeGuideDescription}</p>
      <JumpLinks
        label={t.onThisPage}
        items={guides.map(({ id, title }) => ({ id, label: title }))}
      />
      <div className="flex max-w-5xl flex-col divide-y divide-border">
        {guides.map((guide) => (
          <section
            key={guide.id}
            id={guide.id}
            aria-labelledby={`${guide.id}-title`}
            className="flex scroll-mt-16 flex-col gap-6 py-10"
          >
            <h2 id={`${guide.id}-title`} className="text-xl font-bold">
              {guide.title}
            </h2>
            <SizeGuidePanel guide={guide} locale={locale} />
          </section>
        ))}
      </div>
    </SimplePage>
  );
}
