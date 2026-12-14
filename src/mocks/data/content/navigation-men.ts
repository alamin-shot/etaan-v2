import type { MockNavAudience } from "@/types/mocks/navigation";

export const menNavigation: MockNavAudience = {
  id: "men",
  label: { en: "Men", bn: "পুরুষ" },
  groups: [],
  columns: [
    {
      title: { en: "Clothing", bn: "পোশাক" },
      links: [
        { label: { en: "Shirts", bn: "শার্ট" }, href: "/c/men/shirts" },
        { label: { en: "T-shirts", bn: "টি-শার্ট" }, href: "/c/men/t-shirts" },
        { label: { en: "Polos", bn: "পোলো" }, href: "/c/men/polos" },
        { label: { en: "Panjabi", bn: "পাঞ্জাবি" }, href: "/c/men/panjabi" },
        { label: { en: "Trousers", bn: "ট্রাউজার" }, href: "/c/men/trousers" },
        { label: { en: "Jeans", bn: "জিন্স" }, href: "/c/men/jeans" },
      ],
    },
    {
      title: { en: "Featured", bn: "বাছাই করা" },
      links: [
        { label: { en: "New in", bn: "নতুন এসেছে" }, href: "/c/men/new" },
        {
          label: { en: "Best sellers", bn: "সবচেয়ে বেশি বিক্রি" },
          href: "/c/men/best-sellers",
        },
      ],
    },
  ],
  saleLinks: [
    { label: { en: "Men's sale", bn: "পুরুষদের সেল" }, href: "/c/men/sale" },
    { label: { en: "All sale", bn: "সব সেল" }, href: "/c/sale" },
  ],
};
