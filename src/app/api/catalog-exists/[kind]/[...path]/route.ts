import { catalogExists } from "@/lib/api-handlers/catalog-exists";

// Asked by proxy.ts before it serves /c/* and /p/* (D-219): 204 exists, 404 does not, 503 unknown.
export async function GET(
  _request: Request,
  { params }: RouteContext<"/api/catalog-exists/[kind]/[...path]">,
) {
  const { kind, path } = await params;
  return catalogExists(kind, path.join("/"));
}
