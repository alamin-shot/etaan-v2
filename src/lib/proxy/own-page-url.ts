// Where our own server answers a page, for a fetch from the proxy to itself. On our own machine
// `request.url` is "https://localhost:<port>" when nginx ends the https, but that port speaks http
// only: every 404 would become a 500 (D-303). Vercel answers on the public https address.
export function ownPageUrl(pagePath: string, requestUrl: string) {
  const url = new URL(pagePath, requestUrl);
  if (!process.env.VERCEL_ENV) url.protocol = "http:";
  return url;
}
