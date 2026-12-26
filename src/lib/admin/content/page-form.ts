import { withAnchors } from "@/lib/admin/content/with-anchors";
import type {
  AdminContentPage,
  ContentPageWrite,
} from "@/types/api/admin/content";
import type { PageFormValues } from "@/types/forms/admin-content";

export const toPageForm = (page: AdminContentPage): PageFormValues => ({
  title: page.title,
  description: page.description,
  shown: !page.hidden,
  blocks: page.blocks,
  faq: page.faq ?? [],
});

// Anchors are unique over the whole page: text and questions together.
export function toPageWrite(
  { title, description, shown, blocks, faq }: PageFormValues,
  { version, hidden }: Pick<AdminContentPage, "version" | "hidden">,
): ContentPageWrite {
  const taken = new Set<string>();
  return {
    title,
    description,
    version,
    // The seven fixed pages have no such field.
    ...(hidden !== undefined && { hidden: !shown }),
    blocks: withAnchors(blocks, taken),
    faq: withAnchors(faq, taken),
  };
}
