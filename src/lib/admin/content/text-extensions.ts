import { Extension, Node } from "@tiptap/core";
import StarterKit from "@tiptap/starter-kit";

import { SAFE_HREF } from "@/constants/admin/content";

const BLOCKS = ["heading", "paragraph", "bulletList", "orderedList"];

// The block's own #anchor. A split paragraph doesn't copy it.
const Anchors = Extension.create({
  name: "anchors",
  addGlobalAttributes: () => [
    {
      types: BLOCKS,
      attributes: {
        anchorId: { default: "", rendered: false, keepOnSplit: false },
      },
    },
  ],
});

// A list item is one line of text: no lists inside lists (BACKEND-ADMIN §10).
const Item = Node.create({
  name: "listItem",
  content: "paragraph",
  defining: true,
  parseHTML: () => [{ tag: "li" }],
  renderHTML: () => ["li", 0],
  addKeyboardShortcuts() {
    return { Enter: () => this.editor.commands.splitListItem(this.name) };
  },
});

// What a page text may hold, and nothing else (D-165): two heading sizes, paragraphs, two kinds of
// list, bold and links. Pasted text loses everything else.
export const TEXT_EXTENSIONS = [
  StarterKit.configure({
    heading: { levels: [2, 3] },
    link: {
      openOnClick: false,
      autolink: false,
      linkOnPaste: false,
      isAllowedUri: (href) => SAFE_HREF.test(href),
      HTMLAttributes: { target: null, rel: null, class: null },
    },
    listItem: false,
    blockquote: false,
    code: false,
    codeBlock: false,
    hardBreak: false,
    horizontalRule: false,
    italic: false,
    strike: false,
    underline: false,
    trailingNode: false,
  }),
  Item,
  Anchors,
];
