import type { MeasurePoint, SizeDiagram } from "@/types/catalog/size-guide";

// Mock size guides and content pages (split from catalog.ts to stay under 100 lines).

export type MockMeasurement = { label: string; howTo: string };

export type MockSizeGuide = {
  id: string;
  title: string;
  diagram: SizeDiagram;
  points: MeasurePoint[]; // in letter order A, B, C…
  sizes: Record<string, number[]>; // size code → cm per point
};

export type MockContentPage = {
  slug: string;
  title: string;
  faq?: boolean;
};
