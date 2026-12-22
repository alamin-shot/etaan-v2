import { z } from "zod";

import type { MockCartLine } from "@/types/mocks/cart";
import type { MockStore } from "@/types/mocks/store";

const linesSchema: z.ZodType<MockCartLine[]> = z.array(
  z.object({
    skuId: z.string(),
    qty: z.int().positive(),
    price: z.int().nonnegative().optional(),
  }),
);
const key = (owner: string) => `cart/${owner}`;
const TTL_SECONDS = 30 * 24 * 60 * 60;

// A bag in the mock store (D-015): SKU ids, wanted quantities and the price last shown. What is
// charged is always looked up again, like the real backend (§18.2).
export async function readCartLines(store: MockStore, owner: string) {
  const parsed = linesSchema.safeParse(await store.get(key(owner)));
  return parsed.success ? parsed.data : [];
}

export const saveCartLines = (
  store: MockStore,
  owner: string,
  lines: MockCartLine[],
) => store.set(key(owner), lines, TTL_SECONDS);
