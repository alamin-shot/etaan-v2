import type { MockNavAudience } from "@/types/mocks/navigation";

export const menNavigation: MockNavAudience = {
  id: "men",
  label: "Men",
  groups: [],
  columns: [
    {
      title: "Clothing",
      links: [
        { label: "Shirts", href: "/c/men/shirts" },
        { label: "T-shirts", href: "/c/men/t-shirts" },
        { label: "Polos", href: "/c/men/polos" },
        { label: "Panjabi", href: "/c/men/panjabi" },
        { label: "Trousers", href: "/c/men/trousers" },
        { label: "Jeans", href: "/c/men/jeans" },
      ],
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
