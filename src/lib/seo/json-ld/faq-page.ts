import type { ContentFaq } from "@/types/api/content";
import type { JsonLdThing } from "@/types/seo/json-ld";

// FAQPage for the questions shown on the page (D-040).
export function faqPageJsonLd(faq: readonly ContentFaq[]): JsonLdThing {
  return {
    "@type": "FAQPage",
    mainEntity: faq.map(({ question, answer }) => ({
      "@type": "Question",
      name: question,
      acceptedAnswer: { "@type": "Answer", text: answer },
    })),
  };
}
