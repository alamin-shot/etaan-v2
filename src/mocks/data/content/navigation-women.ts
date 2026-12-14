import type { MockNavAudience } from "@/types/mocks/navigation";

export const womenNavigation: MockNavAudience = {
  id: "women",
  label: { en: "Women", bn: "নারী" },
  groups: [],
  columns: [
    {
      title: { en: "Clothing", bn: "পোশাক" },
      links: [
        { label: { en: "Tops", bn: "টপস" }, href: "/c/women/tops" },
        { label: { en: "Kurtis", bn: "কুর্তি" }, href: "/c/women/kurtis" },
        { label: { en: "Dresses", bn: "ড্রেস" }, href: "/c/women/dresses" },
        { label: { en: "Trousers", bn: "ট্রাউজার" }, href: "/c/women/trousers" },
        { label: { en: "Jeans", bn: "জিন্স" }, href: "/c/women/jeans" },
      ],
    },
    {
      title: { en: "Featured", bn: "বাছাই করা" },
      links: [
        { label: { en: "New in", bn: "নতুন এসেছে" }, href: "/c/women/new" },
        {
          label: { en: "Best sellers", bn: "সবচেয়ে বেশি বিক্রি" },
          href: "/c/women/best-sellers",
        },
      ],
    },
  ],
  saleLinks: [
    { label: { en: "Women's sale", bn: "নারীদের সেল" }, href: "/c/women/sale" },
    { label: { en: "All sale", bn: "সব সেল" }, href: "/c/sale" },
  ],
};
