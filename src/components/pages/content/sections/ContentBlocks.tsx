import { RichTextParts } from "./RichTextParts";
import { cn } from "@/lib/cn";
import type { ContentBlocksProps } from "@/types/components/pages/content";

// Headings, paragraphs and lists, each with its own #anchor (D-142).
export function ContentBlocks({ blocks }: ContentBlocksProps) {
  return blocks.map((block) => {
    if (block.type === "paragraph") {
      return (
        <p key={block.anchorId} id={block.anchorId} className="scroll-mt-24">
          <RichTextParts text={block.text} />
        </p>
      );
    }
    if (block.type === "heading") {
      const Heading = block.level === 2 ? "h2" : "h3";
      return (
        <Heading
          key={block.anchorId}
          id={block.anchorId}
          className="scroll-mt-24 pt-4 text-lg font-bold"
        >
          {block.text}
        </Heading>
      );
    }
    const List = block.ordered ? "ol" : "ul";
    return (
      <List
        key={block.anchorId}
        id={block.anchorId}
        className={cn(
          "flex scroll-mt-24 flex-col gap-2 pl-6",
          block.ordered ? "list-decimal" : "list-disc",
        )}
      >
        {block.items.map((item, index) => (
          <li key={index}>
            <RichTextParts text={item} />
          </li>
        ))}
      </List>
    );
  });
}
