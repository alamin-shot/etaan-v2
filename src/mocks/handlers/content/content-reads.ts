import { homeContent } from "@/mocks/data/content/home";
import {
  MOCK_CONTENT_PAGES,
  SAMPLE_UPDATED_AT,
} from "@/mocks/data/content/pages";
import { fail, ok } from "@/mocks/helpers/respond";
import { samplePage } from "@/mocks/helpers/sample-page";
import { validateInput } from "@/mocks/helpers/validate-input";
import { localeQuerySchema } from "@/validations/api/locale-schema";
import type { MockHandler } from "@/types/mocks/handler";

// GET /content/home?locale= (D-139)
export const getHome: MockHandler = (request, { now }) => {
  const input = validateInput(localeQuerySchema, request.query);
  if (!input.ok) return input.response;
  return ok(homeContent(input.value.locale, now));
};

// GET /content/pages/{slug}?locale=
export const getContentPage: MockHandler = (request, { params }) => {
  const input = validateInput(localeQuerySchema, request.query);
  if (!input.ok) return input.response;
  const page = MOCK_CONTENT_PAGES.find((item) => item.slug === params.slug);
  if (!page) return fail(404, "NOT_FOUND", "Page not found.");
  return ok(samplePage(page, input.value.locale, SAMPLE_UPDATED_AT));
};
