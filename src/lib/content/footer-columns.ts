import "server-only";

import { getDictionary } from "@/lib/i18n/get-dictionary";
import { getNavigationCached } from "@/services/content/get-navigation-cached";
import type { FooterColumnProps } from "@/types/components/layout/footer";

// The footer's two link columns: staff's own (plan 26 C), else the built-in ones.
export async function footerColumns(): Promise<FooterColumnProps[]> {
  const [t, navigation] = await Promise.all([
    getDictionary("footer"),
    getNavigationCached(),
  ]);
  const own = navigation.ok ? navigation.data.footer : undefined;
  if (own?.length) {
    return own;
  }
  return [
    {
      title: t.help,
      links: [
        { href: "/track", label: t.track },
        { href: "/faq", label: t.faq },
        { href: "/shipping", label: t.shipping },
        { href: "/returns-policy", label: t.returns },
        { href: "/size-guide", label: t.sizeGuide },
        { href: "/contact", label: t.contact },
      ],
    },
    {
      title: t.company,
      links: [
        { href: "/about", label: t.about },
        { href: "/privacy", label: t.privacy },
        { href: "/terms", label: t.terms },
        { href: "/login", label: t.login },
      ],
    },
  ];
}
