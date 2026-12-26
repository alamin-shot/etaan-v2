import type { SOCIAL_LINKS } from "@/constants/admin/settings";

export type StoreContactLines = {
  lines: { id: string; text: string; href?: string }[];
  socials: { id: (typeof SOCIAL_LINKS)[number]; href: string }[];
  empty: boolean;
};
