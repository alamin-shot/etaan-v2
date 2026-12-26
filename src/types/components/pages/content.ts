import type { ContentBlock, ContentFaq, RichText } from "@/types/api/content";

export type ContentViewProps = { slug: string };

export type RichTextPartsProps = { text: RichText };

export type ContentBlocksProps = { blocks: readonly ContentBlock[] };

export type FaqSectionProps = {
  faq: readonly ContentFaq[];
  jumpLabel: string;
};
