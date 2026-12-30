import type { StaffVideo } from "@/types/api/admin/video";
import type { BannerVideoCut } from "@/types/api/content";
import type { AdminIconName } from "@/types/components/shared/admin-icon";
import type { ContentText } from "@/types/forms/admin-content";
import type { ProductEditorText } from "@/types/forms/admin-product";
import type { VideoUpload } from "@/types/hooks/admin-video";
import type { FormImage } from "@/types/forms/admin-image";
import type { PhotoUpload, UploadKind } from "@/types/media/photo-upload";

export type PhotosText = ProductEditorText["photos"];

export type UploadTileProps = {
  upload: PhotoUpload;
  onDismiss: (key: string) => void;
  t: { photos: PhotosText };
};

export type PhotoDropZoneProps = {
  label: string;
  hint: string;
  disabled: boolean;
  /** One file only (a banner, a category's picture). */
  single?: boolean;
  /** Photos unless said otherwise. */
  accept?: readonly string[];
  icon?: AdminIconName;
  onPick: (files: File[]) => void;
};

/** One picture with its alt text; the form value is a FormImage or null. */
export type ImageFieldProps = {
  name: string;
  label: string;
  hint?: string;
  /** "icon": a square PNG. */
  kind?: UploadKind;
  /** The logo and the icon are named by the shop's name. */
  withoutAlt?: boolean;
  t: PhotosText;
};

export type ImageFieldState = {
  image: FormImage | null;
  uploads: PhotoUpload[];
  pick: (files: File[]) => void;
  dismiss: (key: string) => void;
  remove: () => void;
  error?: string;
};

/** Their labels and hints, the same as in the home page editor. */
export type BannerText = Pick<
  ContentText["home"]["fields"],
  "desktop" | "desktopHint" | "mobile" | "mobileHint" | "href" | "hrefHint"
>;

export type BannerPicturesProps = {
  path: string;
  t: BannerText;
  photos: PhotosText;
};

/** percent: leave out when nobody knows how far it is. */
export type UploadProgressProps = { label: string; percent?: number };

export type VideoText = ContentText["home"]["video"];

/** One video of the surrounding form; the value is a SectionVideo or null. */
export type VideoFieldProps = { name: string; t: VideoText };

export type VideoUploadTileProps = {
  upload: VideoUpload;
  onStop: () => void;
  t: VideoText;
};

export type VideoStateProps = { video: StaffVideo; t: VideoText };

export type VideoPreviewProps = { label: string; cut: BannerVideoCut };
