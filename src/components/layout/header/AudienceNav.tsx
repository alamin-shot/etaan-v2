import { NavLink } from "@/components/shared/nav-link";
import { getDictionary } from "@/lib/i18n/get-dictionary";
import { getNavigationCached } from "@/services/content/get-navigation-cached";

// Men / Women / Juniors links in the header row from md (on phones they are in the ☰ menu).
export async function AudienceNav() {
  const [t, navigation] = await Promise.all([
    getDictionary("header"),
    getNavigationCached(),
  ]);
  if (!navigation.ok) return null;

  return (
    <nav aria-label={t.audiences} className="hidden md:block">
      <ul className="flex items-center gap-6 text-sm font-bold caps">
        {navigation.data.audiences.map((audience) => (
          <li key={audience.id}>
            <NavLink href={`${audience.href}`}>{audience.label}</NavLink>
          </li>
        ))}
      </ul>
    </nav>
  );
}
