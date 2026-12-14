import {
  bengaliFont,
  languageNameFont,
  latinFont,
  latinMoreFont,
  takaFont,
} from "@/config/fonts/fonts";
import { cn } from "@/lib/cn";
import type { Locale } from "@/types/i18n/locale";

// Font variables for <html>. Bangla pages load the full Bengali font anyway, so only the others get
// the small cut for "৳" and the language name; the full font stays available for typed Bangla (D-222).
export function fontVariables(locale: Locale) {
  return cn(
    latinFont.variable,
    latinMoreFont.variable,
    bengaliFont.variable,
    locale !== "bn" && [takaFont.variable, languageNameFont.variable],
  );
}
