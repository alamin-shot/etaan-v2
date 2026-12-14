import { MOCK_SIZE_GUIDES } from "@/mocks/data/catalog/size-guides";
import { MOCK_MEASUREMENTS } from "@/mocks/data/catalog/size-guides/measurements";
import { fail, ok } from "@/mocks/helpers/respond";
import { validateInput } from "@/mocks/helpers/validate-input";
import { localeQuerySchema } from "@/validations/api/locale-schema";
import type { MockHandler } from "@/types/mocks/handler";

// GET /catalog/size-guides?locale= (list for /size-guide, D-140)
export const listSizeGuides: MockHandler = (request) => {
  const input = validateInput(localeQuerySchema, request.query);
  if (!input.ok) return input.response;
  const { locale } = input.value;
  return ok(
    MOCK_SIZE_GUIDES.map((guide) => ({
      id: guide.id,
      title: guide.title[locale],
    })),
  );
};

// GET /catalog/size-guides/{id}?locale= (D-033)
export const getSizeGuide: MockHandler = (request, { params }) => {
  const input = validateInput(localeQuerySchema, request.query);
  if (!input.ok) return input.response;
  const { locale } = input.value;
  const guide = MOCK_SIZE_GUIDES.find((item) => item.id === params.id);
  if (!guide) return fail(404, "NOT_FOUND", "Size guide not found.");
  return ok({
    id: guide.id,
    title: guide.title[locale],
    diagram: guide.diagram,
    measurements: guide.points.map((point) => ({
      point,
      label: MOCK_MEASUREMENTS[point].label[locale],
      howTo: MOCK_MEASUREMENTS[point].howTo[locale],
    })),
    sizes: Object.entries(guide.sizes).map(([code, cm]) => ({
      code,
      label: code,
      cm,
    })),
  });
};
