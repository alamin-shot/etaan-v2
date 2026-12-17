// The admin host is never crawled (D-147); X-Robots-Tag and noindex say the same.
export function GET() {
  return new Response("User-agent: *\nDisallow: /\n", {
    headers: { "content-type": "text/plain; charset=utf-8" },
  });
}
