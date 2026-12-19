// Mock-only shapes for product photos (L1, D-264).

// One photo on a product, in shop order within its colour. `src` is filled in by the server when
// the product is saved, so the shop never has to look photos up.
export type MockPhoto = {
  mediaId: string;
  colour: string;
  alt: string;
  src: string;
  width: number;
  height: number;
};

// An uploaded file in the mock store: waiting for its bytes, then ready to use.
export type MockMediaRecord = {
  status: "pending" | "ready";
  bytes: number;
  width: number;
  height: number;
  createdAt: string;
  createdBy: string;
};
