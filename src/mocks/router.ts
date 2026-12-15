import { mockNow } from "@/mocks/helpers/clock";
import { asHttpQuery } from "@/mocks/helpers/as-http-query";
import { mockFault } from "@/mocks/helpers/faults";
import { mockLatency } from "@/mocks/helpers/latency";
import { matchPath } from "@/lib/routing/match-api-path";
import { fail } from "@/mocks/helpers/respond";
import { MOCK_ROUTES } from "@/mocks/routes";
import { getMockStore } from "@/mocks/store/mock-store";
import type { CreateMockRouter } from "@/types/mocks/handler";

// Only reached through the data-source resolver (D-001), which passes the mock settings from env.
export const createMockRouter: CreateMockRouter =
  (settings) => async (request) => {
    await mockLatency(settings);
    const fault = mockFault(request, settings);
    if (fault) return fault;
    for (const route of MOCK_ROUTES) {
      if (route.method !== request.method) continue;
      const params = matchPath(route.pattern, request.path);
      if (!params) continue;
      const httpRequest = { ...request, query: asHttpQuery(request.query) };
      return route.handler(httpRequest, {
        now: mockNow(settings),
        params,
        store: getMockStore(settings.store),
        settings,
      });
    }
    return fail(404, "NOT_FOUND", "Not found.");
  };
