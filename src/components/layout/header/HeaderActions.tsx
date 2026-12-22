import { Suspense } from "react";

import { AccountLink } from "./AccountLink";
import { SearchLink } from "./SearchLink";
import { CartBagButton } from "@/components/features/cart/CartBagButton";
import { ThemeToggle } from "@/components/shared/theme-toggle";
import { Icon } from "@/components/ui/icon";
import { IconButton } from "@/components/ui/icon-button";
import { getDictionary } from "@/lib/i18n/get-dictionary";

// Right side of the header. The account icon is a login link in the server HTML; after load it
// carries returnTo, or points to /account when signed in (D-236). The bag icon opens the bag drawer (L5).
// Header links are on every page, so none of them is prefetched: that work ran right after start-up
// and competed with the first photo on phones (D-222).
// The theme icon is shown from md; on phones the theme switch is a row in the menu (D-187).
export async function HeaderActions() {
  const [t, tMenu, tCart] = await Promise.all([
    getDictionary("header"),
    getDictionary("menu"),
    getDictionary("cart"),
  ]);
  return (
    <div className="flex items-center gap-1 md:gap-2">
      <SearchLink />
      <Suspense
        fallback={
          <IconButton
            href="/login"
            prefetch={false}
            label={t.account}
            icon={<Icon name="user" />}
          />
        }
      >
        <AccountLink label={t.account} />
      </Suspense>
      <CartBagButton
        label={t.cart}
        countOne={tCart.countOne}
        countMany={tCart.count}
      />
      <ThemeToggle
        labels={{ toDark: t.toDark, toLight: t.toLight, row: tMenu.darkTheme }}
        className="hidden md:inline-flex"
      />
    </div>
  );
}
