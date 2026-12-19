import type { MockNavAudience } from "@/types/mocks/navigation";

export const menNavigation: MockNavAudience = {
  id: "men",
  label: "Men",
  columns: [
    {
      title: "Clothing",
      links: [], // built from the categories (L3)
    },
    {
      title: "Featured",
      links: [
        { label: "New in", href: "/c/men/new" },
        {
          label: "Best sellers",
          href: "/c/men/best-sellers",
        },
      ],
    },
  ],
  saleLinks: [
    { label: "Men's sale", href: "/c/men/sale" },
    { label: "All sale", href: "/c/sale" },
  ],
};
