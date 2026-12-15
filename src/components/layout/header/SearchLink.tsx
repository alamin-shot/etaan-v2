import { SearchLauncher } from "@/components/features/search/launcher";
import { getDictionary } from "@/lib/i18n/get-dictionary";

// Hands the header's search entry its words; the entry itself is a small client leaf.
export async function SearchLink() {
  const [header, t, common, catalog] = await Promise.all([
    getDictionary("header"),
    getDictionary("search"),
    getDictionary("common"),
    getDictionary("catalog"),
  ]);
  const { title, field, submit, clear, prompt, tooShort } = t;
  const { categories, products, suggestionCount, noSuggestions } = t;
  return (
    <SearchLauncher
      entry={{ label: header.search, placeholder: header.searchPlaceholder }}
      labels={{
        title,
        field,
        submit,
        clear,
        prompt,
        tooShort,
        categories,
        products,
        suggestionCount,
        noSuggestions,
        failed: t.failed,
        allResults: t.allResults,
        close: common.close,
      }}
      price={{ current: catalog.priceNow, original: catalog.priceWas }}
    />
  );
}
