import { mediaFile } from "@/lib/api-handlers/media-file";

// Uploaded product photos with the mock backend (L1): see mediaFile.
export async function GET(
  _request: Request,
  { params }: RouteContext<"/api/media/[id]">,
) {
  return mediaFile((await params).id);
}
