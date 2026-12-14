import { NavLink } from "@/components/shared/nav-link";
import { cn } from "@/lib/cn";
import type { LocaleLinksProps } from "@/types/components/shared/locale-switcher";

// English | বাংলা as real links (crawlable, work without JS); the current one is marked.
export function LocaleLinks({ label, options, className }: LocaleLinksProps) {
  return (
    <nav
      aria-label={label}
      className={cn("flex items-center gap-4 text-sm", className)}
    >
      <span className="text-fg-muted">{label}</span>
      <ul className="flex gap-4">
        {options.map((option) => (
          <li key={option.locale}>
            <NavLink
              href={option.href}
              lang={option.locale}
              hrefLang={option.locale}
              aria-current={option.current ? "page" : undefined}
              className={cn(
                "font-language",
                option.current && "font-bold underline underline-offset-4",
              )}
            >
              {option.name}
            </NavLink>
          </li>
        ))}
      </ul>
    </nav>
  );
}
