import type { PHOTO_ERRORS, UPLOAD_TYPES } from "@/constants/admin/media";

export type PhotoError = (typeof PHOTO_ERRORS)[number];

// A photo shrunk in the browser, ready to upload (D-264).
export type PreparedPhoto = {
  blob: Blob;
  type: (typeof UPLOAD_TYPES)[number];
  width: number;
  height: number;
};

/** An icon becomes a square PNG, everything else a WebP. */
export type UploadKind = "photo" | "icon";

export type PreparedResult =
  { ok: true; photo: PreparedPhoto } | { ok: false; error: PhotoError };

// One picked file on its way to the product (shown under its colour until it is added).
export type PhotoUpload = {
  key: string;
  colour: string;
  name: string;
  stage: "preparing" | "uploading" | "failed";
  percent: number;
  error: PhotoError | null;
};

export type UploadProgress = (percent: number) => void;
