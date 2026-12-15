import { category, collections } from "@/mocks/helpers/category";

// 3 audiences × 2 main groups; leaves match the menu links /c/<audience>/<slug> (D-213).
const top = (audience: string) => ({ parentId: `${audience}/topwear` });
const bottom = (audience: string) => ({ parentId: `${audience}/bottomwear` });

export const MOCK_CATEGORIES = [
  category("men", "audience", "Men"),
  category("men/topwear", "group", "Topwear", { parentId: "men" }),
  category("men/bottomwear", "group", "Bottomwear", {
    parentId: "men",
  }),
  category("men/shirts", "category", "Shirts", top("men")),
  category("men/t-shirts", "category", "T-shirts", top("men")),
  category("men/polos", "category", "Polos", top("men")),
  category("men/panjabi", "category", "Panjabi", top("men")),
  category("men/trousers", "category", "Trousers", bottom("men")),
  category("men/jeans", "category", "Jeans", bottom("men")),
  ...collections("men"),

  category("women", "audience", "Women"),
  category("women/topwear", "group", "Tops & dresses", {
    parentId: "women",
  }),
  category("women/bottomwear", "group", "Bottoms", {
    parentId: "women",
  }),
  category("women/tops", "category", "Tops", top("women")),
  category("women/kurtis", "category", "Kurtis", top("women")),
  category("women/dresses", "category", "Dresses", top("women")),
  category("women/trousers", "category", "Trousers", bottom("women")),
  category("women/jeans", "category", "Jeans", bottom("women")),
  ...collections("women"),

  category("juniors", "audience", "Juniors"),
  category("juniors/topwear", "group", "Tops & dresses", {
    parentId: "juniors",
  }),
  category("juniors/bottomwear", "group", "Bottoms", {
    parentId: "juniors",
  }),
  category("juniors/t-shirts", "category", "T-shirts", top("juniors")),
  category("juniors/shirts", "category", "Shirts", top("juniors")),
  category("juniors/dresses", "category", "Dresses", top("juniors")),
  category("juniors/trousers", "category", "Trousers", bottom("juniors")),
  // Age groups from the menu (Boys, Girls, Baby): categories directly under Juniors.
  category("juniors/boys", "category", "Boys", { parentId: "juniors" }),
  category("juniors/girls", "category", "Girls", {
    parentId: "juniors",
  }),
  category("juniors/baby", "category", "Baby", { parentId: "juniors" }),
  ...collections("juniors"),

  // The whole shop's sale (D-221): a collection with no audience above it.
  category("sale", "collection", "Sale", { rule: "sale" }),
];
