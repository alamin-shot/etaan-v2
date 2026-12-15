import type { MockProductSeed } from "@/types/mocks/catalog";

const toPoisha = (taka: string) => Number(taka) * 100;

// "slug|name|price|c1,c2,c3|fit|season|flags"; flags: flash=<Taka> compare=<Taka> age=<group> soldout.
export function parseSeed(row: string, audience: string): MockProductSeed {
  const [
    slug = "",
    name = "",
    price = "0",
    colours = "",
    fit,
    season,
    flags = "",
  ] = row.split("|");
  const [c1 = "", c2 = "", c3 = ""] = colours.split(",");
  const seed: MockProductSeed = {
    slug,
    name,
    price: toPoisha(price),
    colours: [c1, c2, c3],
    fit,
    season,
  };
  for (const flag of flags.split(" ").filter(Boolean)) {
    const [key, value = ""] = flag.split("=");
    if (key === "flash") seed.flashPrice = toPoisha(value);
    if (key === "compare") seed.compareAt = toPoisha(value);
    if (key === "age") seed.extraCategories = [`${audience}/${value}`];
    if (key === "soldout") seed.soldOut = true;
  }
  return seed;
}
