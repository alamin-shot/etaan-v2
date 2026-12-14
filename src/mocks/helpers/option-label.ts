import { MOCK_COLOURS } from "@/mocks/data/catalog/colours";
import {
  MOCK_FITS,
  MOCK_PRODUCT_TYPES,
  MOCK_SEASONS,
} from "@/mocks/data/catalog/options";
import type { Locale } from "@/types/i18n/locale";
import type { MockOption } from "@/types/mocks/catalog";

const LISTS: Record<"colour" | "fit" | "productType" | "season", MockOption[]> =
  {
    colour: MOCK_COLOURS,
    fit: MOCK_FITS,
    productType: MOCK_PRODUCT_TYPES,
    season: MOCK_SEASONS,
  };

// { code, label } for a facet value; unknown codes fall back to the code itself.
export function option(list: keyof typeof LISTS, code: string, locale: Locale) {
  const found = LISTS[list].find((item) => item.code === code);
  return { code, label: found ? found.name[locale] : code };
}

export function colourOf(code: string, locale: Locale) {
  const found = MOCK_COLOURS.find((colour) => colour.code === code);
  return {
    code,
    name: found?.name[locale] ?? code,
    swatch: found?.swatch ?? "#CCCCCC",
  };
}
