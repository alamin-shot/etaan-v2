import { getDictionary } from "@/lib/i18n/get-dictionary";

// First focusable element on every page: jumps past the header to <main id="main"> (§15.4).
export async function SkipLink() {
  const t = await getDictionary("common");
  return (
    <a
      href="#main"
      className="sr-only z-(--z-skip-link) bg-bg-inverse px-4 py-3 text-sm font-bold text-fg-inverse focus:not-sr-only focus:fixed focus:top-2 focus:left-2"
    >
      {t.skipToContent}
    </a>
  );
}
