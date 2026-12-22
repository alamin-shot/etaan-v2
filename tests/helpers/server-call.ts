import { readFileSync } from "node:fs";
import { createRequire } from "node:module";
import { join } from "node:path";

// Calls one of the site's Server Functions over HTTP, exactly as a browser does (D-297): the id is
// read from our own build, the answer is React's own format. Also used by the stub backend.
const { createFromReadableStream } = createRequire(
  join(process.cwd(), "package.json"),
)("next/dist/compiled/react-server-dom-turbopack/client.edge");
const MANIFEST = ".next/server/server-reference-manifest.json";

// A page sent along with an answer names its client code; nothing here ever runs it.
Object.assign(globalThis, {
  __next_chunk_load__: () => Promise.resolve(),
  __next_require__: () => ({}),
});

export function functionId(name: string): string {
  const { node } = JSON.parse(readFileSync(MANIFEST, "utf8"));
  const id = Object.keys(node).find((key) => node[key].exportedName === name);
  if (!id) throw new Error(`No Server Function "${name}" in ${MANIFEST}`);
  return id;
}

// The headers and body of the POST. `body` is sent as JSON text, like axios does.
export const callRequest = (
  name: "callShop" | "callStaff",
  method: string,
  url: string,
  body?: unknown,
) => ({
  headers: {
    "next-action": functionId(name),
    "content-type": "text/plain;charset=UTF-8",
    accept: "text/x-component",
  },
  data: JSON.stringify([
    { method, url, ...(body !== undefined && { body: JSON.stringify(body) }) },
  ]),
});

// The answer of a call: the handler's status and body.
export async function readAnswer(bytes: BlobPart) {
  const { a } = await createFromReadableStream(new Blob([bytes]).stream(), {
    serverConsumerManifest: {
      moduleMap: null,
      serverModuleMap: null,
      moduleLoading: null,
    },
  });
  return a;
}

// A read through the shop's function, without a browser.
export async function shopGet(origin: string, url: string) {
  const { headers, data } = callRequest("callShop", "GET", url);
  const response = await fetch(`${origin}/`, {
    method: "POST",
    headers: { ...headers, origin },
    body: data,
  });
  return readAnswer(await response.arrayBuffer());
}
