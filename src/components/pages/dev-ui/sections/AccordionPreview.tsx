import { PreviewRow } from "@/components/pages/dev-ui/PreviewRow";
import { Accordion } from "@/components/ui/accordion";
import type { PreviewMoreProps } from "@/types/components/pages/dev-ui";

export function AccordionPreview({ more }: PreviewMoreProps) {
  const items = more.faqQ.map((title, i) => ({
    id: `faq${i}`,
    title,
    content: <p>{more.faqA[i]}</p>,
    defaultOpen: i === 0,
  }));
  // The preview renders every section twice (light and dark) with one group name, and the browser keeps
  // only one item of a group open, so the single variant starts closed here.
  const closed = items.map((item) => ({ ...item, defaultOpen: false }));
  return (
    <>
      <PreviewRow label='variant="multiple"'>
        <Accordion items={items} className="w-full max-w-md" />
      </PreviewRow>
      <PreviewRow label='variant="single"'>
        <Accordion
          items={closed}
          variant="single"
          name="preview-faq"
          className="w-full max-w-md"
        />
      </PreviewRow>
    </>
  );
}
