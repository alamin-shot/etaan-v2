import type { JSONContent } from "@tiptap/core";

import { SAFE_HREF } from "@/constants/admin/content";
import type { ContentBlock, RichText } from "@/types/api/content";

const plain = (node: JSONContent): string =>
  (node.text ?? "") + (node.content ?? []).map(plain).join("");

const hrefOf = (node: JSONContent) => {
  const href: unknown = node.marks?.find(({ type }) => type === "link")?.attrs
    ?.href;
  return typeof href === "string" && SAFE_HREF.test(href) ? href : undefined;
};

// A line of text: a plain string, or parts as soon as a word is bold or a link.
function toRichText(node: JSONContent): RichText {
  const parts = (node.content ?? []).map((part) => {
    const href = hrefOf(part);
    const bold = part.marks?.some(({ type }) => type === "bold");
    return {
      text: part.text ?? "",
      ...(bold && { bold: true as const }),
      ...(href && { href }),
    };
  });
  const marked = parts.some((part) => "bold" in part || "href" in part);
  return marked ? parts : plain(node);
}

const anchorOf = (node: JSONContent): string => {
  const id: unknown = node.attrs?.anchorId;
  return typeof id === "string" ? id : "";
};

// The text editor's document → blocks for the API. Empty lines are left out; a new block has no
// anchorId yet (withAnchors gives it one when the page is saved).
export function docToBlocks(doc: JSONContent): ContentBlock[] {
  return (doc.content ?? []).flatMap((node): ContentBlock[] => {
    if (plain(node).trim() === "") return [];
    const anchorId = anchorOf(node);
    if (node.type === "heading") {
      const level = node.attrs?.level === 3 ? 3 : 2;
      return [{ type: "heading", anchorId, level, text: plain(node) }];
    }
    if (node.type === "bulletList" || node.type === "orderedList") {
      const items = (node.content ?? [])
        .filter((item) => plain(item).trim() !== "")
        .map((item) => toRichText(item.content?.[0] ?? {}));
      const ordered = node.type === "orderedList";
      return [{ type: "list", anchorId, ordered, items }];
    }
    return [{ type: "paragraph", anchorId, text: toRichText(node) }];
  });
}
