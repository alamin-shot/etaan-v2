import type { MockNavAudience } from "@/types/mocks/navigation";

export const womenNavigation: MockNavAudience = {
  id: "women",
  label: "Women",
  columns: [
    {
      title: "Clothing",
      links: [], // built from the categories (L3)
    },
    {
      title: "Featured",
      links: [
        { label: "New in", href: "/c/women/new" },
        {
          label: "Best sellers",
          href: "/c/women/best-sellers",
        },
      ],
    },
  ],
  saleLinks: [
    { label: "Women's sale", href: "/c/women/sale" },
    { label: "All sale", href: "/c/sale" },
  ],
};
