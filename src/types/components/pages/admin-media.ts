import type { MediaItem, MediaList, MediaQuery } from "@/types/api/admin/media";
import type { AdminUiText } from "@/types/components/shared/admin-editor";
import type { AdminMessages } from "@/types/forms/admin";
import type { OfficeText } from "@/types/forms/admin-office";

export type MediaText = OfficeText["media"];

type Shared = { canDelete: boolean; admin: AdminMessages; t: MediaText };

export type MediaGridProps = Shared & { list: MediaList; query: MediaQuery };

export type MediaCardProps = Shared & { item: MediaItem };

export type MediaUsesProps = { uses: MediaItem["uses"]; t: MediaText };

export type DeleteMediaProps = { id: string; t: MediaText; ui: AdminUiText };
