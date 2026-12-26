import type { JSONContent } from "@tiptap/core";

import type { ContentBlock, RichText } from "@/types/api/content";

const toText = (text: RichText): JSONContent[] =>
  (typeof text === "string" ? [{ text }] : text)
    .filter((part) => part.text !== "")
    .map((part) => ({
      type: "text",
      text: part.text,
      marks: [
        ...("bold" in part && part.bold ? [{ type: "bold" }] : []),
        ...("href" in part && part.href
          ? [{ type: "link", attrs: { href: part.href } }]
          : []),
      ],
    }));

// Saved blocks → the text editor's document. `anchorId` travels along, so links to a heading keep
// working after its text changes.
export const blocksToDoc = (blocks: readonly ContentBlock[]): JSONContent => ({
  type: "doc",
  content: blocks.length
    ? blocks.map((block): JSONContent => {
        const attrs = { anchorId: block.anchorId };
        if (block.type === "list") {
          return {
            type: block.ordered ? "orderedList" : "bulletList",
            attrs,
            content: block.items.map((item) => ({
              type: "listItem",
              content: [{ type: "paragraph", content: toText(item) }],
            })),
          };
        }
        return block.type === "heading"
          ? {
              type: "heading",
              attrs: { ...attrs, level: block.level },
              content: toText(block.text),
            }
          : { type: "paragraph", attrs, content: toText(block.text) };
      })
    : [{ type: "paragraph" }],
});
