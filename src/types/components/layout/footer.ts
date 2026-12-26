import type { NavPath } from "@/types/api/content";
import type { StoreContactProps } from "@/types/components/features/store-contact";

export type FooterContactProps = StoreContactProps & { title: string };

export type FooterLink = { href: NavPath; label: string };

export type FooterColumnProps = {
  title: string;
  links: readonly FooterLink[];
};
