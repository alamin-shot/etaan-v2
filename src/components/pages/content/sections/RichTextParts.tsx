import Link from "next/link";

import { isSitePath } from "@/lib/content/is-site-path";
import type { RichTextPartsProps } from "@/types/components/pages/content";

const LINK = "underline underline-offset-4";

// A text with bold words and links. Our own pages open through the router, others in the same tab.
export function RichTextParts({ text }: RichTextPartsProps) {
  if (typeof text === "string") return text;
  return text.map(({ text: words, bold, href }, index) => {
    const content = bold ? <strong>{words}</strong> : words;
    if (!href) return <span key={index}>{content}</span>;
    return isSitePath(href) ? (
      <Link key={index} href={href} className={LINK}>
        {content}
      </Link>
    ) : (
      <a key={index} href={href} className={LINK} rel="noopener">
        {content}
      </a>
    );
  });
}
