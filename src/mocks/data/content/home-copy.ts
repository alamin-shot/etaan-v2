import type { LocalizedText } from "@/types/mocks/handler";

// Sample home text (mock only).
export const HOME_COPY = {
  heroTitle: { en: "New season", bn: "নতুন সিজন" },
  heroCta: { en: "Shop now", bn: "এখনই কিনুন" },
  heroAlt: { en: "Kurti, dress and top", bn: "কুর্তি, ড্রেস ও টপ" },
  menHeroAlt: { en: "Shirt, panjabi and jeans", bn: "শার্ট, পাঞ্জাবি ও জিন্স" },
  juniorsHeroAlt: {
    en: "T-shirt, dress and trousers",
    bn: "টি-শার্ট, ড্রেস ও ট্রাউজার",
  },
  saleAlt: {
    en: "Polo, dress and jeans on sale",
    bn: "সেলে পোলো, ড্রেস ও জিন্স",
  },
  byCategory: { en: "Shop by category", bn: "ক্যাটাগরি অনুযায়ী কিনুন" },
  newIn: { en: "New in", bn: "নতুন এসেছে" },
  bestSellers: { en: "Best sellers", bn: "সবচেয়ে বেশি বিক্রি" },
  men: { en: "Men", bn: "পুরুষ" },
  women: { en: "Women", bn: "নারী" },
  juniors: { en: "Juniors", bn: "শিশু" },
} satisfies Record<string, LocalizedText>;
