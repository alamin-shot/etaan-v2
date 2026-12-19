import { buildProducts } from "@/mocks/helpers/build-products";
import { juniorsDresses } from "@/mocks/data/catalog/products/juniors-dresses";
import { juniorsShirts } from "@/mocks/data/catalog/products/juniors-shirts";
import { juniorsTShirts } from "@/mocks/data/catalog/products/juniors-t-shirts";
import { juniorsTrousers } from "@/mocks/data/catalog/products/juniors-trousers";
import { menJeans } from "@/mocks/data/catalog/products/men-jeans";
import { menPanjabi } from "@/mocks/data/catalog/products/men-panjabi";
import { menPolos } from "@/mocks/data/catalog/products/men-polos";
import { menShirts } from "@/mocks/data/catalog/products/men-shirts";
import { menTShirts } from "@/mocks/data/catalog/products/men-t-shirts";
import { menTrousers } from "@/mocks/data/catalog/products/men-trousers";
import { womenDresses } from "@/mocks/data/catalog/products/women-dresses";
import { womenJeans } from "@/mocks/data/catalog/products/women-jeans";
import { womenKurtis } from "@/mocks/data/catalog/products/women-kurtis";
import { womenTops } from "@/mocks/data/catalog/products/women-tops";
import { womenTrousers } from "@/mocks/data/catalog/products/women-trousers";

// The seed groups (category, type, size set) and the 120 mock products built from them once per
// server process (D-079, D-213).
export const MOCK_PRODUCT_GROUPS = [
  menShirts,
  menTShirts,
  menPolos,
  menPanjabi,
  menTrousers,
  menJeans,
  womenTops,
  womenKurtis,
  womenDresses,
  womenTrousers,
  womenJeans,
  juniorsTShirts,
  juniorsShirts,
  juniorsDresses,
  juniorsTrousers,
];

export const MOCK_PRODUCTS = buildProducts(MOCK_PRODUCT_GROUPS);
