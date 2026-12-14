import { THEME_SCRIPT } from "@/constants/theme/theme-script";

// Server component placed in <head>; sets data-theme on <html> before paint (D-182, D-185, D-186).
export function ThemeScript() {
  return <script dangerouslySetInnerHTML={{ __html: THEME_SCRIPT }} />;
}
