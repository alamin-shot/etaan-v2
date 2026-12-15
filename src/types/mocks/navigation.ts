import type { AudienceId, NavPath } from "@/types/api/content";

export type MockNavLink = { label: string; href: NavPath };

export type MockNavColumn = { title: string; links: MockNavLink[] };

export type MockNavAudience = {
  id: AudienceId;
  label: string;
  groups: MockNavLink[];
  columns: MockNavColumn[];
  saleLinks: MockNavLink[];
};
