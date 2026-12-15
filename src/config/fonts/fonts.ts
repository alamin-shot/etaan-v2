import localFont from "next/font/local";

// D-073 placeholders, self-hosted (no request to Google at runtime). The files in ./files are Google
// Fonts' own cuts of Inter (OFL). Bangla uses system fonts only (D-223), see --font-sans. Every main font has a size-adjusted fallback, so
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
