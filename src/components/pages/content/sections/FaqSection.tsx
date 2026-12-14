import { JsonLd } from "@/components/shared/json-ld";
import { JumpLinks } from "@/components/shared/simple-page";
import { faqPageJsonLd } from "@/lib/seo/json-ld/faq-page";
import type { FaqSectionProps } from "@/types/components/pages/content";

// Questions with their answers always open and a link to each (D-169 A-2), plus FAQPage data.
export function FaqSection({ faq, jumpLabel }: FaqSectionProps) {
  return (
    <div className="flex flex-col gap-6 pt-4">
      <JsonLd data={faqPageJsonLd(faq)} />
      <JumpLinks
        label={jumpLabel}
        items={faq.map(({ anchorId, question }) => ({
          id: anchorId,
          label: question,
        }))}
      />
      {faq.map(({ anchorId, question, answer }) => (
        <section
          key={anchorId}
          id={anchorId}
          className="flex scroll-mt-24 flex-col gap-2"
        >
          <h2 className="text-lg font-bold">{question}</h2>
          <p>{answer}</p>
        </section>
      ))}
    </div>
  );
}
