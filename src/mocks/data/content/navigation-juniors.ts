import type { MockNavAudience } from "@/types/mocks/navigation";

export const juniorsNavigation: MockNavAudience = {
  id: "juniors",
  label: "Juniors",
  columns: [
    {
      title: "Clothing",
      links: [], // built from the categories (L3)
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
