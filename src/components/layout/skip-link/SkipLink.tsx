import { getDictionary } from "@/lib/i18n/get-dictionary";
import { getLocale } from "@/lib/i18n/get-locale";

// First focusable element on every page: jumps past the header to <main id="main"> (§15.4).
export async function SkipLink() {
  const locale = await getLocale();
  const t = await getDictionary(locale, "common");
  return (
    <a
      href="#main"
      className="sr-only z-(--z-skip-link) bg-bg-inverse px-4 py-3 text-sm font-bold text-fg-inverse focus:not-sr-only focus:fixed focus:top-2 focus:left-2"
    >
      {t.skipToContent}
    </a>
  );
}
