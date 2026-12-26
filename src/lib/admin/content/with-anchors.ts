import { plainText } from "@/lib/content/plain-text";
import type { ContentBlock, ContentFaq } from "@/types/api/content";

const slug = (text: string) =>
  text
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "")
    .slice(0, 50)
    .replace(/-+$/, "") || "part";

const textOf = (item: ContentBlock | ContentFaq) =>
  "question" in item
    ? item.question
    : item.type === "list"
      ? item.type
      : plainText(item.text);

// Every block and question gets its own #anchor. One that has an anchor keeps it, so links to it go
// on working; a copy (pasted twice) or a new one gets a name from its text.
export function withAnchors<T extends ContentBlock | ContentFaq>(
  items: readonly T[],
  taken = new Set<string>(),
): T[] {
  const kept = new Set<string>();
  const known = items.map(({ anchorId }) => {
    const keep = anchorId !== "" && !kept.has(anchorId) && !taken.has(anchorId);
    if (keep) kept.add(anchorId);
    return keep;
  });
  kept.forEach((id) => taken.add(id));
  return items.map((item, index) => {
    if (known[index]) return item;
    const base = slug(textOf(item));
    let anchorId = base;
    for (let n = 2; taken.has(anchorId); n += 1) anchorId = `${base}-${n}`;
    taken.add(anchorId);
    return { ...item, anchorId };
  });
}
