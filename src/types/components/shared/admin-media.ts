import type { AdminIconName } from "@/types/components/shared/admin-icon";
import type { ProductEditorText } from "@/types/forms/admin-product";
import type { FormImage } from "@/types/forms/admin-image";
import type { PhotoUpload } from "@/types/media/photo-upload";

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
