import type { ProductFormValues } from "@/types/forms/admin-product";
import type { PhotoUpload } from "@/types/media/photo-upload";

export type FormPhoto = ProductFormValues["photos"][number];

export type PhotoUploadsState = {
  uploads: PhotoUpload[];
  // Starts preparing and uploading the files; `room` = how many more this colour may take.
  add: (colour: string, files: File[], room: number) => void;
  dismiss: (key: string) => void;
};

// One saved photo as its tile shows it; `index` is its place in the form's photo list.
export type PhotoItem = {
  id: string;
  index: number;
  url: string;
  isFirst: boolean;
  isLast: boolean;
};

export type PhotoGroup = {
  colour: string;
  label: string;
  photos: PhotoItem[];
  uploads: PhotoUpload[];
  full: boolean;
};

export type PhotosFieldState = {
  groups: PhotoGroup[];
  add: (colour: string, files: File[]) => void;
  shift: (index: number, step: -1 | 1) => void;
  makeMain: (index: number) => void;
  remove: (index: number) => void;
  dismiss: (key: string) => void;
  error?: string;
};
