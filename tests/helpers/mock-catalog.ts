import { mkdtempSync } from "node:fs";
import { tmpdir } from "node:os";
import path from "node:path";

import { z } from "zod";

import { TEST_MOCK_SETTINGS } from "./mock-router";
import { createMockRouter } from "@/mocks/router";
import { getMockStore } from "@/mocks/store/mock-store";

// A2 batch 1: admin edits saved in the mock store show on the mock shop (plan 17 §2).
export function freshMock() {
  const dir = mkdtempSync(path.join(tmpdir(), "etaan-catalog-"));
  const settings = {
    ...TEST_MOCK_SETTINGS,
    store: { kind: "file" as const, dir },
  };
  const router = createMockRouter(settings);
  const get = async <T>(url: `/${string}`, schema: z.ZodType<T>) => {
    const res = await router({ method: "GET", path: url });
    return {
      status: res.status,
      data: z.object({ data: schema }).safeParse(res.body).data?.data,
    };
  };
  return { dir, store: getMockStore(settings.store), get };
}
