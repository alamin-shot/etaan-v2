import { category, collections } from "@/mocks/helpers/category";

// 3 audiences × 2 main groups; leaves match the menu links /c/<audience>/<slug> (D-213).
const top = (audience: string) => ({ parentId: `${audience}/topwear` });
const bottom = (audience: string) => ({ parentId: `${audience}/bottomwear` });

export const MOCK_CATEGORIES = [
  category("men", "audience", "Men", "পুরুষ"),
  category("men/topwear", "group", "Topwear", "টপওয়্যার", { parentId: "men" }),
  category("men/bottomwear", "group", "Bottomwear", "বটমওয়্যার", {
    parentId: "men",
  }),
  category("men/shirts", "category", "Shirts", "শার্ট", top("men")),
  category("men/t-shirts", "category", "T-shirts", "টি-শার্ট", top("men")),
  category("men/polos", "category", "Polos", "পোলো", top("men")),
  category("men/panjabi", "category", "Panjabi", "পাঞ্জাবি", top("men")),
  category("men/trousers", "category", "Trousers", "ট্রাউজার", bottom("men")),
  category("men/jeans", "category", "Jeans", "জিন্স", bottom("men")),
  ...collections("men", "পুরুষদের"),

  category("women", "audience", "Women", "নারী"),
  category("women/topwear", "group", "Tops & dresses", "টপস ও ড্রেস", {
    parentId: "women",
  }),
  category("women/bottomwear", "group", "Bottoms", "বটমস", {
    parentId: "women",
  }),
  category("women/tops", "category", "Tops", "টপস", top("women")),
  category("women/kurtis", "category", "Kurtis", "কুর্তি", top("women")),
  category("women/dresses", "category", "Dresses", "ড্রেস", top("women")),
  category(
    "women/trousers",
    "category",
    "Trousers",
    "ট্রাউজার",
    bottom("women"),
  ),
  category("women/jeans", "category", "Jeans", "জিন্স", bottom("women")),
  ...collections("women", "নারীদের"),

  category("juniors", "audience", "Juniors", "শিশু"),
  category("juniors/topwear", "group", "Tops & dresses", "টপস ও ড্রেস", {
    parentId: "juniors",
  }),
  category("juniors/bottomwear", "group", "Bottoms", "বটমস", {
    parentId: "juniors",
  }),
  category(
    "juniors/t-shirts",
    "category",
    "T-shirts",
    "টি-শার্ট",
    top("juniors"),
  ),
  category("juniors/shirts", "category", "Shirts", "শার্ট", top("juniors")),
  category("juniors/dresses", "category", "Dresses", "ড্রেস", top("juniors")),
  category(
    "juniors/trousers",
    "category",
    "Trousers",
    "ট্রাউজার",
    bottom("juniors"),
  ),
  // Age groups from the menu (Boys, Girls, Baby): categories directly under Juniors.
  category("juniors/boys", "category", "Boys", "ছেলে", { parentId: "juniors" }),
  category("juniors/girls", "category", "Girls", "মেয়ে", {
    parentId: "juniors",
  }),
  category("juniors/baby", "category", "Baby", "বেবি", { parentId: "juniors" }),
  ...collections("juniors", "শিশুদের"),

  // The whole shop's sale (D-221): a collection with no audience above it.
  category("sale", "collection", "Sale", "সেল", { rule: "sale" }),
];
