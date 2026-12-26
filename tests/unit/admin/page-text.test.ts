import { getSchema } from "@tiptap/core";
import { describe, expect, it } from "vitest";

import { blocksToDoc } from "@/lib/admin/content/blocks-to-doc";
import { docToBlocks } from "@/lib/admin/content/doc-to-blocks";
import { TEXT_EXTENSIONS } from "@/lib/admin/content/text-extensions";
import { withAnchors } from "@/lib/admin/content/with-anchors";
import type { ContentBlock } from "@/types/api/content";

const blocks: ContentBlock[] = [
  { type: "heading", anchorId: "who", level: 2, text: "Who we are" },
  {
    type: "paragraph",
    anchorId: "p1",
    text: [
      { text: "Read our " },
      { text: "questions", bold: true, href: "/faq" },
    ],
  },
  { type: "list", anchorId: "l1", ordered: true, items: ["One", "Two"] },
];

describe("page text ⇄ editor (plan 24 H)", () => {
  it("comes back the same, through the editor's own rules", () => {
    const schema = getSchema(TEXT_EXTENSIONS);
    const node = schema.nodeFromJSON(blocksToDoc(blocks));
    node.check();
    expect(docToBlocks(node.toJSON())).toEqual(blocks);
  });

  it("drops empty lines and links that could run code", () => {
    const link = { type: "link", attrs: { href: "javascript:alert(1)" } };
    const text = { type: "text", text: "Click", marks: [link] };
    const doc = {
      type: "doc",
      content: [{ type: "paragraph" }, { type: "paragraph", content: [text] }],
    };
    expect(docToBlocks(doc)).toEqual([
      { type: "paragraph", anchorId: "", text: "Click" },
    ]);
  });

  it("the editor knows no other kinds of text", () => {
    const { nodes, marks } = getSchema(TEXT_EXTENSIONS);
    expect(Object.keys(nodes).sort()).toEqual(
      "bulletList doc heading listItem orderedList paragraph text".split(" "),
    );
    expect(Object.keys(marks).sort()).toEqual(["bold", "link"]);
  });
});

describe("anchors", () => {
  const heading = (anchorId: string, text: string): ContentBlock => ({
    type: "heading",
    anchorId,
    level: 2,
    text,
  });
  const ids = (items: ContentBlock[]) =>
    withAnchors(items).map(({ anchorId }) => anchorId);

  it("keeps known ones, names new ones, and never gives one twice", () => {
    expect(
      ids([
        heading("", "Our story"),
        heading("our-story", "Changed since"),
        heading("our-story", "Pasted copy"),
        heading("", "বাংলা"),
      ]),
    ).toEqual(["our-story-2", "our-story", "pasted-copy", "part"]);
  });
});
