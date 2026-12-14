import type { MockPricedProduct } from "@/types/mocks/catalog";

const normalize = (text: string) =>
  text.toLocaleLowerCase().normalize("NFC").trim();

// Every word must appear in the English or Bangla name, type or colours; name hits rank first.
export function searchProducts(products: MockPricedProduct[], query: string) {
  const words = normalize(query).split(/\s+/).filter(Boolean);
  const scored = products.flatMap((product) => {
    const name = normalize(`${product.name.en} ${product.name.bn}`);
    const extra = normalize(
      `${product.productType} ${product.colours.join(" ")} ${product.fit ?? ""}`,
    );
    let score = 0;
    for (const word of words) {
      if (name.includes(word)) score += 2;
      else if (extra.includes(word)) score += 1;
      else return [];
    }
    return [{ product, score }];
  });
  return scored.sort((a, b) => b.score - a.score).map(({ product }) => product);
}
