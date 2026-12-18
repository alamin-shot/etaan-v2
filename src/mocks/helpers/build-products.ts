import { MOCK_SIZE_SETS } from "@/mocks/data/catalog/options";
import { hash } from "@/mocks/helpers/hash";
import { parseSeed } from "@/mocks/helpers/parse-seed";
import { isAudience } from "@/lib/catalog/is-audience";
import type { MockProduct, MockProductGroup } from "@/types/mocks/catalog";

const DAY_MS = 86_400_000;
const NEWEST = Date.UTC(2026, 10, 30);

// Seed groups → full mock products (ids, sizes, dates, ranks). Prices in poisha (D-029).
export function buildProducts(groups: MockProductGroup[]): MockProduct[] {
  let index = 0;
  return groups.flatMap((group) => {
    const audience = group.category.split("/")[0] ?? "";
    if (!isAudience(audience))
      throw new Error(`Unknown audience in ${group.category}`);
    return group.rows.map((row) => {
      index += 1;
      const {
        compareAt,
        flashPrice,
        extraCategories = [],
        ...seed
      } = parseSeed(row, audience);
      const sizeSet = extraCategories.includes("juniors/baby")
        ? "baby"
        : group.sizeSet;
      return {
        ...seed,
        id: `prd_${String(index).padStart(3, "0")}`,
        audience,
        categories: [group.category, ...extraCategories],
        productType: group.productType,
        sizeSet,
        sizes: MOCK_SIZE_SETS[sizeSet] ?? [],
        compareAtPrice: compareAt,
        flashPrice,
        publishedAt: new Date(
          NEWEST - ((index * 37) % 180) * DAY_MS,
        ).toISOString(),
        salesRank: hash(seed.slug) % 1000,
        status: "active" as const,
        version: 1,
      };
    });
  });
}
