import type { StoreContactProps } from "@/types/components/features/store-contact";

const LINK = "transition-opacity duration-(--duration-fast) hover:opacity-70";

// Phone, email, address, opening hours and social pages from the admin's settings (footer and
// contact page).
export function StoreContact({ contact, names }: StoreContactProps) {
  const { lines, socials } = contact;
  return (
    <ul className="flex flex-col gap-3 text-sm">
      {lines.map(({ id, text, href }) => (
        <li key={id} className="wrap-anywhere whitespace-pre-line">
          {href ? (
            <a href={href} className={LINK}>
              {text}
            </a>
          ) : (
            text
          )}
        </li>
      ))}
      {socials.length ? (
        <li className="flex flex-wrap gap-x-5 gap-y-3">
          {socials.map(({ id, href }) => (
            <a key={id} href={href} rel="noopener" className={LINK}>
              {names[id]}
            </a>
          ))}
        </li>
      ) : null}
    </ul>
  );
}
