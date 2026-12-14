import type { KeyboardEvent, MouseEvent, RefObject } from "react";

export type LightboxImage = {
  src: string;
  alt: string;
  width: number;
  height: number;
};

export type LightboxLabels = {
  close: string;
  zoomIn: string;
  zoomOut: string;
  previous: string;
  next: string;
  slide: (n: number, total: number) => string;
};

export type LightboxProps = {
  open: boolean;
  onClose: () => void;
  /** Name of the dialog, e.g. "Product images". */
  label: string;
  images: readonly LightboxImage[];
  /** Index of the image shown first. */
  start: number;
  labels: LightboxLabels;
};

export type LightboxSlidesProps = Pick<LightboxProps, "images" | "start"> & {
  trackRef: RefObject<HTMLUListElement | null>;
  index: number;
  zoomed: boolean;
};

export type LightboxArrowsProps = {
  labels: Pick<LightboxLabels, "previous" | "next">;
  onPrevious?: () => void;
  onNext?: () => void;
};

export type LightboxTrackApi = {
  trackRef: RefObject<HTMLUListElement | null>;
  index: number;
  zoomed: boolean;
  toggleZoom: () => void;
  previous?: () => void;
  next?: () => void;
  onKeyDown: (event: KeyboardEvent) => void;
};

export type OpenLightboxApi = {
  open: boolean;
  start: number;
  /** Grows with every opening; 0 = never opened (nothing is loaded yet). */
  session: number;
  openAt: (index: number, event: MouseEvent<HTMLElement>) => void;
  onClose: () => void;
};
