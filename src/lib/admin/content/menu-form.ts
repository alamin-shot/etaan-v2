import type { MenuLink, MenuPart, MenuWrite } from "@/types/admin/shop-menu";
import type {
  MenuFormValues,
  MenuLinkValues,
} from "@/types/forms/admin-shop-menu";

const toLinks = (links: readonly MenuLink[]): MenuLinkValues[] =>
  links.map(({ hidden, ...link }) => ({ ...link, shown: !hidden }));
const fromLinks = (links: readonly MenuLinkValues[]): MenuLink[] =>
  links.map(({ label, href, shown }) => ({
    label,
    // The form accepts only addresses that start with one "/".
    href: `/${href.slice(1)}`,
    hidden: !shown,
  }));

export const newMenuLink = (): MenuLinkValues => ({
  label: "",
  href: "",
  shown: true,
});
export const newMenuColumn = () => ({
  title: "",
  shown: true,
  links: [newMenuLink()],
});

export const toMenuForm = (part: MenuPart): MenuFormValues => ({
  label: part.label,
  top: toLinks(part.top),
  columns: part.columns.map(({ title, hidden, links }) => ({
    title,
    shown: !hidden,
    links: toLinks(links),
  })),
  sale: toLinks(part.sale),
});

export const toMenuWrite = (
  values: MenuFormValues,
  version: number,
): MenuWrite => ({
  version,
  label: values.label,
  top: fromLinks(values.top),
  columns: values.columns.map(({ title, shown, links }) => ({
    title,
    hidden: !shown,
    links: fromLinks(links),
  })),
  sale: fromLinks(values.sale),
});
