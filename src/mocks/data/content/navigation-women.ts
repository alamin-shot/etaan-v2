import type { MockNavAudience } from "@/types/mocks/navigation";

export const womenNavigation: MockNavAudience = {
  id: "women",
  label: "Women",
  groups: [],
  columns: [
    {
      title: "Clothing",
      links: [
        { label: "Tops", href: "/c/women/tops" },
        { label: "Kurtis", href: "/c/women/kurtis" },
        { label: "Dresses", href: "/c/women/dresses" },
        { label: "Trousers", href: "/c/women/trousers" },
        { label: "Jeans", href: "/c/women/jeans" },
      ],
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
