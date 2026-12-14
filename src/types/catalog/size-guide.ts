import type {
  MEASURE_POINTS,
  SIZE_DIAGRAMS,
} from "@/constants/catalog/size-guide";

export type SizeDiagram = (typeof SIZE_DIAGRAMS)[number];
export type MeasurePoint = (typeof MEASURE_POINTS)[number];

/** One measuring line: which view it is drawn on, its ends, and where its letter goes. */
export type DiagramMark = {
  point: MeasurePoint;
  view: "front" | "back";
  line: readonly [x1: number, y1: number, x2: number, y2: number];
  letter: readonly [x: number, y: number];
};

/** Outlines in a 400×500 box per view. */
export type DiagramShape = {
  body: string;
  front: string;
  back: string;
  marks: readonly DiagramMark[];
};
