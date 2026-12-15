import { MOCK_SIZE_GUIDES } from "@/mocks/data/catalog/size-guides";
import { MOCK_MEASUREMENTS } from "@/mocks/data/catalog/size-guides/measurements";
import { fail, ok } from "@/mocks/helpers/respond";
import type { MockHandler } from "@/types/mocks/handler";

// GET /catalog/size-guides (list for /size-guide, D-140)
export const listSizeGuides: MockHandler = () => {
  return ok(
    MOCK_SIZE_GUIDES.map((guide) => ({
      id: guide.id,
      title: guide.title,
    })),
  );
};

// GET /catalog/size-guides/{id} (D-033)
export const getSizeGuide: MockHandler = (request, { params }) => {
  const guide = MOCK_SIZE_GUIDES.find((item) => item.id === params.id);
  if (!guide) return fail(404, "NOT_FOUND", "Size guide not found.");
  return ok({
    id: guide.id,
    title: guide.title,
    diagram: guide.diagram,
    measurements: guide.points.map((point) => ({
      point,
      label: MOCK_MEASUREMENTS[point].label,
      howTo: MOCK_MEASUREMENTS[point].howTo,
    })),
    sizes: Object.entries(guide.sizes).map(([code, cm]) => ({
      code,
      label: code,
      cm,
    })),
  });
};
