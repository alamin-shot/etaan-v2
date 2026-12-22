import { expect, it } from "vitest";

import { parseListingParams } from "@/lib/params/listing/parse-listing-params";
import { toProductQuery } from "@/lib/params/listing/to-product-query";
import { facetsSchema } from "@/validations/api/catalog/facets-schema";

const FREE = { amount: 0, currency: "BDT" };

// Letter and age sizes reach the API as it writes them; other codes stay lowercase (D-288).
it("sizes keep their case, other codes do not", () => {
  const raw = { size: "XL,2-3Y,30,<x>", fit: "SLIM" };
  const params = parseListingParams(raw, "newest");
  expect(params).toMatchObject({ size: ["XL", "2-3Y", "30"], fit: ["slim"] });
  const facets = facetsSchema.parse({
    ...{ colour: [], fit: [], season: [], productType: [] },
    size: [{ code: "XL", label: "XL", count: 1 }],
    price: { min: FREE, max: FREE },
  });
  expect(toProductQuery(params, { page: 1, facets }).size).toEqual(["XL"]);
});
