import type { MockProduct } from "@/types/mocks/catalog";

// What the server sets on every editor save (D-262): version, change time, first publish time,
// "never published", and former slugs (only an address that was public gets a 308).
export function nextVersion(
  before: MockProduct,
  after: MockProduct,
  at: string,
): MockProduct {
  const neverPublished =
    before.neverPublished === true && after.status === "draft";
  const goesLive = before.status === "draft" && after.status === "active";
  const kept = (before.formerSlugs ?? []).filter((slug) => slug !== after.slug);
  const moved = before.slug !== after.slug && before.neverPublished !== true;
  const formerSlugs = moved ? [...kept, before.slug] : kept;
  return {
    ...after,
    version: before.version + 1,
    updatedAt: at,
    publishedAt: goesLive && before.neverPublished ? at : before.publishedAt,
    neverPublished: neverPublished || undefined,
    formerSlugs: formerSlugs.length ? formerSlugs : undefined,
  };
}
