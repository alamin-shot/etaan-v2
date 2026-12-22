import { z } from "zod";

import { SEO_PAGE_IDS } from "@/constants/seo/page-seo";
import { seoPageIdSchema } from "@/validations/api/admin/page-seo-schemas";
import type { AdminPageSeo, SeoPageId } from "@/types/api/admin/page-seo";
import type { MockStore } from "@/types/mocks/store";

const KEY = "admin/page-seo";
const savedSchema = z.partialRecord(
  seoPageIdSchema,
  z.object({
    title: z.string(),
    description: z.string(),
    version: z.int().positive(),
    updatedAt: z.string(),
  }),
);

// Saved page SEO in the mock store (L4, D-278). A page never saved has empty text, version 1.
export async function readPageSeo(store: MockStore) {
  const parsed = savedSchema.safeParse(await store.get(KEY));
  return parsed.success ? parsed.data : {};
}

export const pageSeoType = (id: SeoPageId) => (id === "home" ? "home" : "page");

export async function listPageSeo(store: MockStore): Promise<AdminPageSeo[]> {
  const saved = await readPageSeo(store);
  return SEO_PAGE_IDS.map((id) => ({
    type: pageSeoType(id),
    id,
    title: saved[id]?.title ?? "",
    description: saved[id]?.description ?? "",
    version: saved[id]?.version ?? 1,
    updatedAt: saved[id]?.updatedAt ?? null,
  }));
}

export async function savePageSeo(store: MockStore, page: AdminPageSeo) {
  const saved = await readPageSeo(store);
  const { title, description, version, updatedAt } = page;
  await store.set(KEY, {
    ...saved,
    [page.id]: { title, description, version, updatedAt: updatedAt ?? "" },
  });
}
