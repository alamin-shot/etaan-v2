export type CatalogKind = "c" | "p";

export type CatalogAddress = `/${CatalogKind}/${string}`;

// What is known about a /c/* or /p/* address (D-219, D-262).
export type CatalogItemCheck =
  | { kind: "exists" }
  | { kind: "missing" }
  | { kind: "moved"; to: CatalogAddress };
