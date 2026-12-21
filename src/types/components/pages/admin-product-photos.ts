import type { ProductEditorText } from "@/types/forms/admin-product";
import type { EditorChoices } from "@/types/hooks/admin-product-editor";
import type {
  PhotoGroup,
  PhotoItem,
  PhotosFieldState,
} from "@/types/hooks/admin-product-photos";
import type { PhotoUpload } from "@/types/media/photo-upload";

export type PhotosTabProps = { choices: EditorChoices; t: ProductEditorText };

export type ColourPhotosProps = {
  group: PhotoGroup;
  field: PhotosFieldState;
  t: ProductEditorText;
};

export type PhotoTileProps = {
  photo: PhotoItem;
  field: PhotosFieldState;
  t: ProductEditorText;
};

export type UploadTileProps = {
  upload: PhotoUpload;
  onDismiss: (key: string) => void;
  t: ProductEditorText;
};

export type PhotoDropZoneProps = {
  label: string;
  hint: string;
  disabled: boolean;
  onPick: (files: File[]) => void;
};
