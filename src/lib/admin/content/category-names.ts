import type { CategoryTree } from "@/types/api/catalog";
import type { FilterOption } from "@/types/components/shared/admin-filters";

// Every category as a choice: "Men", "Men / Topwear", "Men / Shirts".
export const categoryNames = (tree: CategoryTree): FilterOption[] =>
  tree.flatMap((audience) => [
    { value: audience.id, label: audience.name },
    ...audience.children.flatMap((group) =>
      [group, ...group.children].map(({ id, name }) => ({
        value: id,
        label: `${audience.name} / ${name}`,
      })),
    ),
  ]);
