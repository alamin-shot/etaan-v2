import type { MockNavAudience } from "@/types/mocks/navigation";

export const juniorsNavigation: MockNavAudience = {
  id: "juniors",
  label: "Juniors",
  groups: [
    { label: "Boys", href: "/c/juniors/boys" },
    { label: "Girls", href: "/c/juniors/girls" },
    { label: "Baby", href: "/c/juniors/baby" },
  ],
  columns: [
    {
      title: "Clothing",
      links: [
        {
          label: "T-shirts",
          href: "/c/juniors/t-shirts",
        },
        { label: "Shirts", href: "/c/juniors/shirts" },
        { label: "Dresses", href: "/c/juniors/dresses" },
        {
          label: "Trousers",
          href: "/c/juniors/trousers",
        },
      ],
    },
  ],
  saleLinks: [
    {
      label: "Juniors' sale",
      href: "/c/juniors/sale",
    },
    { label: "All sale", href: "/c/sale" },
  ],
};
