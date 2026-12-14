import localFont from "next/font/local";

// D-073 placeholders, self-hosted (no request to Google at runtime). The files in ./files are Google
// Fonts' own cuts of Inter and Noto Sans Bengali (OFL). Every main font has a size-adjusted fallback, so
// swapping in the web font does not move text (D-208).

// English letters, digits, common punctuation and é (piqué): 35 KB instead of 48 KB, preloaded
// (D-222).
export const latinFont = localFont({
  src: "./files/inter-basic-latin.woff2",
  weight: "100 900",
  variable: "--font-latin",
  display: "swap",
  adjustFontFallback: "Arial",
  declarations: [
    {
      prop: "unicode-range",
      value:
        "U+0020-007E, U+00A0, U+00A9, U+00B7, U+00D7, U+00E9, U+2013-2014, U+2018-2019, U+201C-201D, U+2022, U+2026",
    },
  ],
});

// The rest of Inter (è, ñ, €…): downloaded only when a page has such a letter. It stands before
// latinFont in the list, because that one's Arial fallback has these letters too.
export const latinMoreFont = localFont({
  src: "./files/inter-latin.woff2",
  weight: "100 900",
  variable: "--font-latin-more",
  display: "swap",
  preload: false,
  adjustFontFallback: false,
  declarations: [
    {
      prop: "unicode-range",
      value:
        "U+00A1-00A8, U+00AA-00B6, U+00B8-00D6, U+00D8-00E8, U+00EA-00FF, U+0131, U+0152-0153, U+20AC, U+2122, U+2212",
    },
  ],
});

// Not preloaded: a root-layout font would preload on /en too (D-208, Q7); it loads when Bengali text is
// on the page. Local, because the Google version also pulled its own 26 KB Latin part on /bn (D-222).
export const bengaliFont = localFont({
  src: "./files/noto-sans-bengali.woff2",
  weight: "100 900",
  variable: "--font-bengali",
  display: "swap",
  preload: false,
  adjustFontFallback: "Arial",
  declarations: [
    {
      prop: "unicode-range",
      value: "U+0951-0952, U+0964-0965, U+0980-09FE, U+200C-200D, U+25CC",
    },
  ],
});

// English pages need Bengali only for "৳" and the word "বাংলা" in the language switch. This 5 KB cut of
// the same font (made by Google Fonts for exactly those letters, OFL) saves them the 106 KB full font
// (D-222). Two families, because a family without some letters would break other Bengali words:
// "৳" alone is safe everywhere, the language name only where that one word is shown.
export const takaFont = localFont({
  src: "./files/noto-sans-bengali-taka-name.woff2",
  weight: "100 900",
  variable: "--font-taka",
  display: "swap",
  preload: false,
  adjustFontFallback: false,
  declarations: [{ prop: "unicode-range", value: "U+09F3" }],
});

export const languageNameFont = localFont({
  src: "./files/noto-sans-bengali-taka-name.woff2",
  weight: "100 900",
  variable: "--font-language-name",
  display: "swap",
  preload: false,
  adjustFontFallback: false,
  declarations: [
    { prop: "unicode-range", value: "U+0982, U+09AC, U+09B2, U+09BE" },
  ],
});
