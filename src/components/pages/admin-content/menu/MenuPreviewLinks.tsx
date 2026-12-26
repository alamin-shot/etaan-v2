import type { MenuPreviewLinksProps } from "@/types/components/pages/admin-shop-menu";

export function MenuPreviewLinks({ links }: MenuPreviewLinksProps) {
  return (
    <ul className="flex flex-col gap-1">
      {links.map(({ label }, index) => (
        <li key={index} className="break-words">
          {label}
        </li>
      ))}
    </ul>
  );
}
