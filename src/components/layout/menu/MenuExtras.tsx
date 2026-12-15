import { NavLink } from "@/components/shared/nav-link";
import { ThemeToggle } from "@/components/shared/theme-toggle";
import { getDictionary } from "@/lib/i18n/get-dictionary";

// Below the audience links: help links, then (phones only) the Dark theme row.
export async function MenuExtras() {
  const [t, tHeader] = await Promise.all([
    getDictionary("menu"),
    getDictionary("header"),
  ]);
  const links = [
    { href: `/login`, label: t.login },
    { href: `/faq`, label: t.faq },
    { href: `/contact`, label: t.contact },
  ] as const;

  return (
    <div className="flex flex-col gap-6 border-t border-border pt-6">
      <section aria-label={t.help}>
        <h3 className="mb-3 text-xs caps text-fg-muted">{t.help}</h3>
        <ul className="flex flex-col gap-3 md:flex-row md:gap-8">
          {links.map((link) => (
            <li key={link.href}>
              <NavLink href={link.href}>{link.label}</NavLink>
            </li>
          ))}
        </ul>
      </section>
      <div className="flex flex-col gap-4 md:hidden">
        <ThemeToggle
          variant="row"
          labels={{
            toDark: tHeader.toDark,
            toLight: tHeader.toLight,
            row: t.darkTheme,
          }}
        />
      </div>
    </div>
  );
}
