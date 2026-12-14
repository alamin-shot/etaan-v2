import { AudienceNav } from "./AudienceNav";
import { HeaderActions } from "./HeaderActions";
import { HeaderScroll } from "./HeaderScroll";
import { Logo } from "./Logo";
import { MenuButton } from "./MenuButton";
import { AnnouncementBar } from "@/components/layout/announcement-bar";
import { SiteMenu } from "@/components/layout/menu";
import { getDictionary } from "@/lib/i18n/get-dictionary";
import { getLocale } from "@/lib/i18n/get-locale";

// Announcement bar (scrolls away) + sticky header row (≈52 px phone / 80 px desktop, D-144) + ☰ menu.
// All server-rendered from the cached navigation, so the links are in the HTML for crawlers.
export async function SiteHeader() {
  const locale = await getLocale();
  const t = await getDictionary(locale, "header");
  return (
    <>
      <AnnouncementBar />
      <HeaderScroll>
        <div className="mx-auto flex h-13 max-w-page items-center gap-3 px-gutter md:h-20 md:gap-8">
          <MenuButton label={t.openMenu} />
          <Logo />
          <AudienceNav />
          <div className="ml-auto">
            <HeaderActions />
          </div>
        </div>
      </HeaderScroll>
      <SiteMenu />
    </>
  );
}
