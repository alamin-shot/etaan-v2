import { SearchLink } from "./SearchLink";
import { ThemeToggle } from "@/components/shared/theme-toggle";
import { Icon } from "@/components/ui/icon";
import { IconButton } from "@/components/ui/icon-button";
import { getDictionary } from "@/lib/i18n/get-dictionary";
import { getLocale } from "@/lib/i18n/get-locale";

// Right side of the header. Account (M7) and bag (M6, with count) pages come later.
// Header links are on every page, so none of them is prefetched: that work ran right after start-up
// and competed with the first photo on phones (D-222).
// The theme icon is shown from md; on phones the theme switch is a row in the menu (D-187).
export async function HeaderActions() {
  const locale = await getLocale();
  const [t, tMenu] = await Promise.all([
    getDictionary(locale, "header"),
    getDictionary(locale, "menu"),
  ]);
  return (
    <div className="flex items-center gap-1 md:gap-2">
      <SearchLink />
      <IconButton
        href={`/${locale}/account`}
        prefetch={false}
        label={t.account}
        icon={<Icon name="user" />}
      />
      <IconButton
        href={`/${locale}/cart`}
        prefetch={false}
        label={t.cart}
        icon={<Icon name="bag" />}
      />
      <ThemeToggle
        labels={{ toDark: t.toDark, toLight: t.toLight, row: tMenu.darkTheme }}
        className="hidden md:inline-flex"
      />
    </div>
  );
}
