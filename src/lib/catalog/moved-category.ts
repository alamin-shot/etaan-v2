import type { CategoryTree } from "@/types/api/catalog";

// The category that used to live at `path` (a slug change, L3) → its current path.
export function movedCategory(tree: CategoryTree, path: string) {
  const nodes = tree.flatMap((audience) => [
    audience,
    ...audience.children.flatMap((branch) => [branch, ...branch.children]),
  ]);
  return nodes.find((node) => node.formerPaths?.includes(path))?.path.join("/");
}
