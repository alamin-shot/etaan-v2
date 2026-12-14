import type { MockNavAudience } from "@/types/mocks/navigation";

export const juniorsNavigation: MockNavAudience = {
  id: "juniors",
  label: { en: "Juniors", bn: "শিশু" },
  groups: [
    { label: { en: "Boys", bn: "ছেলে" }, href: "/c/juniors/boys" },
    { label: { en: "Girls", bn: "মেয়ে" }, href: "/c/juniors/girls" },
    { label: { en: "Baby", bn: "বেবি" }, href: "/c/juniors/baby" },
  ],
  columns: [
    {
      title: { en: "Clothing", bn: "পোশাক" },
      links: [
        {
          label: { en: "T-shirts", bn: "টি-শার্ট" },
          href: "/c/juniors/t-shirts",
        },
        { label: { en: "Shirts", bn: "শার্ট" }, href: "/c/juniors/shirts" },
        { label: { en: "Dresses", bn: "ড্রেস" }, href: "/c/juniors/dresses" },
        {
          label: { en: "Trousers", bn: "ট্রাউজার" },
          href: "/c/juniors/trousers",
        },
      ],
    },
  ],
  saleLinks: [
    {
      label: { en: "Juniors' sale", bn: "শিশুদের সেল" },
      href: "/c/juniors/sale",
    },
    { label: { en: "All sale", bn: "সব সেল" }, href: "/c/sale" },
  ],
};
