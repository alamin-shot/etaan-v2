import { ADMIN_THEME_SCRIPT } from "@/constants/theme/admin-theme-script";
import { THEME_SCRIPT } from "@/constants/theme/theme-script";
import type { ThemeScriptProps } from "@/types/theme/theme";

// Server component placed in <head>; sets data-theme on <html> before paint (D-182, D-185, D-186).
// Both scripts are fixed strings; the admin has its own saved theme (D-273).
export function ThemeScript({ app = "shop" }: ThemeScriptProps) {
  const script = app === "admin" ? ADMIN_THEME_SCRIPT : THEME_SCRIPT;
  return <script dangerouslySetInnerHTML={{ __html: script }} />;
}
