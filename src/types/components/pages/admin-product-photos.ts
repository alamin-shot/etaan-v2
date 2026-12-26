import type { ProductEditorText } from "@/types/forms/admin-product";
import type { EditorChoices } from "@/types/hooks/admin-product-editor";
import type {
  PhotoGroup,
  PhotoItem,
  PhotosFieldState,
} from "@/types/hooks/admin-product-photos";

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
