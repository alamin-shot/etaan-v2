import { collectionsMemory } from "@/services/catalog/collections-memory";
import type { ShopCollection } from "@/types/api/catalog";

const PATH = /^\/collections\/([^/]+)\/?$/;

// "/collections/eid-2027" of a collection that doesn't exist or is switched off: a real 404. One
// nobody knows may be brand new, so the list is read once more; no list at all never makes a 404.
export async function isMissingCollection(pathname: string) {
  const id = PATH.exec(pathname)?.[1];
  if (!id) return false;
  const has = (all: ShopCollection[] | null) =>
    all === null || all.some((one) => one.id === id);
  return !(
    has(await collectionsMemory.current()) ||
    has(await collectionsMemory.recheck())
  );
}
