import type { AudienceId, NavPath } from "@/types/api/content";
import type { LocalizedText } from "@/types/mocks/handler";

export type MockNavLink = { label: LocalizedText; href: NavPath };

export type MockNavColumn = { title: LocalizedText; links: MockNavLink[] };

export type MockNavAudience = {
  id: AudienceId;
  label: LocalizedText;
  groups: MockNavLink[];
  columns: MockNavColumn[];
  saleLinks: MockNavLink[];
};
