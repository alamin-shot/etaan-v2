import { loadCatalog } from "@/mocks/catalog/load-catalog";
import { homeContent } from "@/mocks/data/content/home";
import {
  MOCK_CONTENT_PAGES,
  SAMPLE_UPDATED_AT,
} from "@/mocks/data/content/pages";
import { fail, ok } from "@/mocks/helpers/respond";
import { samplePage } from "@/mocks/helpers/sample-page";
import type { MockHandler } from "@/types/mocks/handler";

// GET /content/home (D-139)
export const getHome: MockHandler = async (_request, { now, store }) =>
  ok(homeContent(await loadCatalog(store), now));

// GET /content/pages/{slug}
export const getContentPage: MockHandler = (_request, { params }) => {
  const page = MOCK_CONTENT_PAGES.find((item) => item.slug === params.slug);
  if (!page) return fail(404, "NOT_FOUND", "Page not found.");
  return ok(samplePage(page, SAMPLE_UPDATED_AT));
};
