import { MenuAudienceLinks } from "./MenuAudienceLinks";
import { MenuExtras } from "./MenuExtras";
import { MenuPanel } from "./MenuPanel";
import { getDictionary } from "@/lib/i18n/get-dictionary";
import { getLocale } from "@/lib/i18n/get-locale";
import { getNavigationCached } from "@/services/content/get-navigation-cached";

// Server part of the menu: the link lists are rendered here (in the HTML for crawlers) and handed
// to the client panel as tab content. If navigation fails, the menu still has the help links.
export async function SiteMenu() {
  const locale = await getLocale();
  const [t, tHeader, navigation] = await Promise.all([
    getDictionary(locale, "menu"),
    getDictionary(locale, "header"),
    getNavigationCached(locale),
  ]);
  const audiences = navigation.ok ? navigation.data.audiences : [];
  const items = audiences.map((audience) => ({
    id: audience.id,
    label: audience.label,
    content: <MenuAudienceLinks audience={audience} locale={locale} />,
  }));

  return (
    <MenuPanel
      title={t.title}
      closeLabel={tHeader.closeMenu}
      audiencesLabel={t.audiences}
      items={items}
    >
      <MenuExtras />
    </MenuPanel>
  );
}
