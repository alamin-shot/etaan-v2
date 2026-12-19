// What the proxy learns about a /c/* or /p/* address (D-219, D-262).
export type CatalogItemCheck =
  { kind: "exists" } | { kind: "missing" } | { kind: "moved"; to: string };
