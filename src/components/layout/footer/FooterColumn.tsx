import { NavLink } from "@/components/shared/nav-link";
import type { FooterColumnProps } from "@/types/components/layout/footer";

export function FooterColumn<T extends string>({
  title,
  links,
}: FooterColumnProps<T>) {
  return (
    <nav aria-label={title}>
      <h2 className="mb-4 text-xs font-bold caps">{title}</h2>
      <ul className="flex flex-col gap-3 text-sm">
        {links.map((link) => (
          <li key={link.href}>
            <NavLink href={link.href}>{link.label}</NavLink>
          </li>
        ))}
      </ul>
    </nav>
  );
}
