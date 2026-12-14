import { AnnouncementTrack } from "./AnnouncementTrack";
import { getDictionary } from "@/lib/i18n/get-dictionary";
import { getLocale } from "@/lib/i18n/get-locale";
import { getNavigationCached } from "@/services/content/get-navigation-cached";

// Offers strip above the header (G-05): not sticky, fixed height, CSS marquee (styles/marquee.css).
export async function AnnouncementBar() {
  const locale = await getLocale();
  const [t, navigation] = await Promise.all([
    getDictionary(locale, "header"),
    getNavigationCached(locale),
  ]);
  const messages = navigation.ok ? navigation.data.announcement.messages : [];
  if (messages.length === 0) return null;

  return (
    <div
      role="region"
      aria-label={t.announcements}
      className="ui-marquee flex h-9 items-center overflow-hidden bg-bg-inverse text-xs text-fg-inverse"
    >
      <div className="ui-marquee-track">
        <AnnouncementTrack messages={messages} />
        <AnnouncementTrack messages={messages} copy />
      </div>
    </div>
  );
}
