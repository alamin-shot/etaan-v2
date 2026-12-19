import { requireStaffPermission } from "@/mocks/admin/auth/bearer-staff";
import { categoryLabel } from "@/mocks/admin/products/rows";
import { loadCatalog } from "@/mocks/catalog/load-catalog";
import {
  MOCK_FITS,
  MOCK_PRODUCT_TYPES,
  MOCK_SEASONS,
} from "@/mocks/data/catalog/options";
import {
  AGE_GROUP_SIZE_SETS,
  isAgeGroup,
  sizeSetFor,
} from "@/mocks/admin/products/size-set";
import { MOCK_COLOURS } from "@/mocks/data/catalog/colours";
import { MOCK_SIZE_SETS } from "@/mocks/data/catalog/options";
import { ok } from "@/mocks/helpers/respond";
import type { MockOption } from "@/types/mocks/catalog";
import type { MockHandler } from "@/types/mocks/handler";

const toOptions = (list: readonly MockOption[]) =>
  list.map((item) => ({ value: item.code, label: item.name }));

// GET /admin/products/options: categories products can live in, types, seasons, fits.
export const getProductOptions: MockHandler = async (request, { store }) => {
  const auth = await requireStaffPermission(store, request, "products.view");
  if (!auth.ok) return auth.response;
  const catalog = await loadCatalog(store);
  const leaves = catalog.categories
    .filter((category) => category.kind === "category")
    .map((category) => ({
      value: category.id,
      label: categoryLabel(catalog, category.id),
    }));
  return ok({
    categories: leaves,
    editorCategories: leaves.flatMap((leaf) => {
      const sizeSet = sizeSetFor(catalog.categories, leaf.value, null);
      return sizeSet ? [{ ...leaf, sizeSet }] : [];
    }),
    ageGroups: leaves
      .filter((leaf) => isAgeGroup(leaf.value))
      .map((leaf) => ({
        ...leaf,
        sizeSet: AGE_GROUP_SIZE_SETS[leaf.value] ?? null,
      })),
    colours: MOCK_COLOURS.map((c) => ({
      value: c.code,
      label: c.name,
      swatch: c.swatch,
    })),
    sizeSets: MOCK_SIZE_SETS,
    types: toOptions(MOCK_PRODUCT_TYPES),
    seasons: toOptions(MOCK_SEASONS),
    fits: toOptions(MOCK_FITS),
  });
};
