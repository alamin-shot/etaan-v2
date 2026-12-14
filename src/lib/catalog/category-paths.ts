import type { CategoryTree } from "@/types/api/catalog";

// Every category path in the tree ("men", "men/topwear", "men/shirts", …), for generateStaticParams.
export function categoryPaths(tree: CategoryTree): string[] {
  return tree.flatMap((audience) => [
    audience.path.join("/"),
    ...audience.children.flatMap((branch) => [
      branch.path.join("/"),
      ...branch.children.map((leaf) => leaf.path.join("/")),
    ]),
  ]);
}
