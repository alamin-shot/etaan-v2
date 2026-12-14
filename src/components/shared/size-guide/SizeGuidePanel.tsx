import { GarmentDiagram } from "./GarmentDiagram";
import { SizeMeasurements } from "./SizeMeasurements";
import { measureLetter } from "@/lib/catalog/measure-letter";
import { getDictionary } from "@/lib/i18n/get-dictionary";
import type { SizeGuidePanelProps } from "@/types/components/shared/size-guide";

// Size guide like the reference (screenshot 04, D-221): size buttons and that size's measurements,
// beside the diagram and the how-to-measure notes. The columns follow the panel's own width, so it
// fits the product drawer and the size guide page.
export async function SizeGuidePanel({ guide, locale }: SizeGuidePanelProps) {
  const t = await getDictionary(locale, "product");
  const { selectSize, measurements, measurementsOf, cm, inch } = t;
  return (
    <div className="@container text-sm">
      <div className="grid gap-8 @xl:grid-cols-2">
        <SizeMeasurements
          guide={guide}
          locale={locale}
          labels={{ selectSize, measurements, measurementsOf, cm, inch }}
        />
        <div className="flex flex-col gap-6">
          <GarmentDiagram
            diagram={guide.diagram}
            measurements={guide.measurements}
            label={t.sizeDiagram}
          />
          <section className="flex flex-col gap-3">
            <h3 className="font-bold">{t.howToMeasure}</h3>
            <dl className="flex flex-col gap-3">
              {guide.measurements.map((item, index) => (
                <div key={item.point}>
                  <dt className="font-bold">
                    {measureLetter(index)}. {item.label}
                  </dt>
                  <dd>{item.howTo}</dd>
                </div>
              ))}
            </dl>
          </section>
        </div>
      </div>
      <p className="pt-8 text-fg-muted">{t.sizeGuideNote}</p>
    </div>
  );
}
