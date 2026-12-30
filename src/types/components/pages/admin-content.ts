import type { ReactNode } from "react";
import type {
  AdminAnnouncement,
  AdminHome,
  AdminSizeGuide,
} from "@/types/api/admin/content";
import type { NavPath } from "@/types/api/content";
import type { AdminUiText } from "@/types/components/shared/admin-editor";
import type { FilterOption } from "@/types/components/shared/admin-filters";
import type { PhotosText } from "@/types/components/shared/admin-media";
import type {
  ContentText,
  HomeSectionValues,
} from "@/types/forms/admin-content";
import type { FormListState } from "@/types/hooks/admin-editor";

export type ContentFrameProps = {
  title: string;
  description: string;
  /** The page in the shop. */
  // null: the page is hidden, so the shop answers 404.
  shopHref: NavPath | null;
  children: ReactNode;
};

export type EditorProps = { canSave: boolean; t: ContentText; ui: AdminUiText };

/** What the home sections' fields need besides the form. */
export type SectionTexts = {
  t: ContentText;
  photos: PhotosText;
  categories: FilterOption[];
  /** Empty while collections are off or there are none. */
  collections: FilterOption[];
  sorts: FilterOption[];
  /** Banners may have a video (the backend part is on, D-344). */
  videos: boolean;
};

export type HomeFormProps = EditorProps &
  Omit<SectionTexts, "t"> & { home: AdminHome };

export type SectionFieldsProps = SectionTexts & { path: string };

export type SectionByTypeProps = SectionFieldsProps & {
  type: HomeSectionValues["type"];
};

export type AddSectionProps = {
  state: {
    list: FormListState;
    chosen: string;
    setChosen: (type: string) => void;
    add: () => void;
  };
  t: ContentText["home"];
};

export type AnnouncementFormProps = EditorProps & { saved: AdminAnnouncement };

export type SizeGuideFormProps = EditorProps & {
  saved: AdminSizeGuide;
  /** Categories that can have the guide; empty until the backend knows them. */
  categories: FilterOption[];
};

export type SizeTableProps = {
  guide: AdminSizeGuide;
  t: ContentText["guide"];
};
